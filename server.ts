import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const IS_VERCEL = Boolean(process.env.VERCEL);

const ALLOWED_ENQUIRY_TYPES = new Set([
  'General Enquiry',
  'Business Partnerships',
  'Distributor Enquiry',
  'Media & Press Enquiry',
  'Supplier Enquiry',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Lightweight per-IP rate limiting (10 submissions per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(clientKey);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

/**
 * Validates an optional outbound webhook URL from server environment variables,
 * enforcing HTTPS and blocking loopback, private, and link-local addresses.
 */
function parseSafeWebhookUrl(rawUrl: string | undefined): URL | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') return null;

  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '::1' ||
    host.startsWith('[') ||
    host.endsWith('.local') ||
    host.startsWith('127.') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    host.startsWith('169.254.') ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  ) {
    return null;
  }

  return parsed;
}

interface ValidatedEnquiry {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  businessEmail: string;
  company: string;
  country: string;
  enquiryType: string;
  message: string;
}

async function persistEnquiryRecord(record: ValidatedEnquiry): Promise<void> {
  if (IS_VERCEL) {
    // Serverless deployments have a read-only project filesystem
    return;
  }
  const dataDir = path.resolve(__dirname, 'data');
  const filePath = path.resolve(dataDir, 'enquiries.json');

  // Strict directory confinement boundary check
  if (!filePath.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path boundary');
  }

  await fs.mkdir(dataDir, { recursive: true });

  let existing: ValidatedEnquiry[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
}

const LEGACY_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/index.html': '/',
  '/about': '/house',
  '/about-us': '/house',
  '/the-house': '/house',
  '/products': '/collection',
  '/spirits': '/collection',
  '/blog': '/journal',
  '/collection/varelion-vodka-crystal-edition': '/collection/vodka-crystal-edition',
  '/collection/varelion-whisky-royal-reserve': '/collection/whisky-royal-reserve',
  '/collection/varelion-rum-imperial-reserve': '/collection/rum-imperial-reserve',
  '/collection/varelion-gin-botanical-edition': '/collection/gin-botanical-edition',
  '/collection/varelion-brandy-sovereign-edition': '/collection/brandy-sovereign-edition',
  '/collection/varelion-agave-obsidian-edition': '/collection/agave-obsidian-edition',
  '/vodka': '/collection/vodka-crystal-edition',
  '/collection/vodka': '/collection/vodka-crystal-edition',
  '/whisky': '/collection/whisky-royal-reserve',
  '/collection/whisky': '/collection/whisky-royal-reserve',
  '/rum': '/collection/rum-imperial-reserve',
  '/collection/rum': '/collection/rum-imperial-reserve',
  '/gin': '/collection/gin-botanical-edition',
  '/collection/gin': '/collection/gin-botanical-edition',
  '/brandy': '/collection/brandy-sovereign-edition',
  '/collection/brandy': '/collection/brandy-sovereign-edition',
  '/agave': '/collection/agave-obsidian-edition',
  '/collection/agave': '/collection/agave-obsidian-edition',
  '/journal/the-art-of-luxury-spirits-craftsmanship-and-quality':
    '/journal/luxury-spirits-craftsmanship-quality',
  '/journal/vodka-whisky-rum-and-gin-four-major-spirits-categories':
    '/journal/vodka-whisky-rum-gin-guide',
  '/journal/what-defines-a-premium-spirits-brand-packaging-identity-craftsmanship':
    '/journal/premium-spirits-brand-packaging',
  '/journal/introducing-the-house-of-varelion': '/journal/house-of-varelion',
  '/journal/anatomy-of-the-varelion-crest': '/journal/varelion-crest-design',
};

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

// Permanent 301 canonicalization for HTML page routes (strips trailing slashes, enforces lowercase, redirects legacy slugs)
app.use((req: Request, res: Response, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }
  const reqPath = req.path;
  if (
    reqPath.startsWith('/api/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/node_modules/') ||
    /\.[a-z0-9]+$/i.test(reqPath)
  ) {
    if (reqPath.toLowerCase() === '/index.html') {
      res.redirect(301, '/');
      return;
    }
    next();
    return;
  }

  const normalized =
    reqPath.length > 1
      ? reqPath.toLowerCase().replace(/\/{2,}/g, '/').replace(/\/+$/, '')
      : '/';
  const target = LEGACY_REDIRECTS[normalized] ?? normalized;
  if (target !== reqPath) {
    res.redirect(301, target);
    return;
  }
  next();
});

// Health endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'varelion-house' });
});

// Contact enquiry endpoint with strict server-side validation and honest delivery status
app.post('/api/contact', async (req: Request, res: Response) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({ error: 'Invalid request format.' });
    return;
  }

  // Reject spam bots silently if honeypot field is filled
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(400).json({ error: 'Submission could not be verified.' });
    return;
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const businessEmail =
    typeof body.businessEmail === 'string' ? body.businessEmail.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const country = typeof body.country === 'string' ? body.country.trim() : '';
  const enquiryType =
    typeof body.enquiryType === 'string' ? body.enquiryType.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Full name must be between 2 and 120 characters.';
  }
  if (!EMAIL_PATTERN.test(businessEmail) || businessEmail.length > 160) {
    fieldErrors.businessEmail = 'Please provide a valid business email address.';
  }
  if (company.length < 2 || company.length > 140) {
    fieldErrors.company = 'Company or organization must be between 2 and 140 characters.';
  }
  if (country.length < 2 || country.length > 100) {
    fieldErrors.country = 'Please specify your country or market.';
  }
  if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
    fieldErrors.enquiryType = 'Please choose a valid enquiry category.';
  }
  if (message.length < 20 || message.length > 2500) {
    fieldErrors.message = 'Message must be between 20 and 2500 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    res.status(400).json({
      error: 'Please review the highlighted fields before submitting.',
      fieldErrors,
    });
    return;
  }

  const referenceId = `VRL-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const record: ValidatedEnquiry = {
    referenceId,
    receivedAt: new Date().toISOString(),
    fullName,
    businessEmail,
    company,
    country,
    enquiryType,
    message,
  };

  const webhookUrl = parseSafeWebhookUrl(process.env.CONTACT_WEBHOOK_URL);

  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...record,
          recipientEmail: process.env.CONTACT_RECIPIENT_EMAIL || undefined,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!forwardRes.ok) {
        res.status(502).json({
          error:
            'The configured external mail relay declined the request. Please try again shortly.',
        });
        return;
      }

      res.status(201).json({
        deliveryMode: 'webhook',
        referenceId,
        message: 'Your enquiry has been transmitted to The House of VARELION.',
        detail:
          'Your correspondence passed verification and was dispatched to the configured House mail relay.',
      });
      return;
    } catch {
      res.status(502).json({
        error:
          'Could not connect to the configured external mail relay. No confirmation has been issued.',
      });
      return;
    }
  }

  // No external mail webhook configured — store safely on server (when writable) and report honestly
  try {
    await persistEnquiryRecord(record);
    res.status(201).json({
      deliveryMode: 'server_queue',
      referenceId,
      message: 'Enquiry validated and logged on the House server.',
      detail:
        'Note: No external email relay is configured in this environment yet, so an email has not been dispatched externally. Configure CONTACT_WEBHOOK_URL in server environment secrets to enable live mail forwarding.',
    });
  } catch {
    res.status(500).json({
      error: 'The server encountered an error saving your enquiry. Please try again.',
    });
  }
});

// Serve static Vite build & SPA fallback in production or Vercel Express mode
if (IS_PRODUCTION || IS_VERCEL) {
  const distDir = path.resolve(__dirname, 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

async function startLocalServer() {
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VARELION server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!IS_VERCEL) {
  startLocalServer().catch((err) => {
    console.error('Failed to start VARELION server:', err);
    process.exit(1);
  });
}

// Export Express app for serverless platforms (such as Vercel Express auto-detection)
export default app;
