import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import {
  ALL_VALID_CANONICAL_PATHS,
  CANONICAL_ORIGIN,
  PERMANENT_PATH_REDIRECTS,
  TEMPORARY_PATH_REDIRECTS,
  isLocalOrPreviewHost,
  normalizeCanonicalOrigin,
  normalizePathname,
} from './src/utils/routeManifest';
import {
  applyNotFoundHeadToHtml,
  applyRouteHeadToHtml,
} from './src/utils/seoRegistry';
import {
  buildRobotsTxt,
  buildSitemapXml,
} from './src/utils/sitemapGenerator';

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
    return;
  }
  const dataDir = path.resolve(__dirname, 'data');
  const filePath = path.resolve(dataDir, 'enquiries.json');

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

function isStaticOrInternalPath(reqPath: string): boolean {
  return (
    reqPath.startsWith('/api/') ||
    reqPath === '/api' ||
    reqPath.startsWith('/_pages/') ||
    reqPath === '/_pages' ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/node_modules/') ||
    /\.[a-z0-9]+$/i.test(reqPath)
  );
}

function getRequestHost(req: Request): string {
  const raw = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  return raw;
}

function getHostnameOnly(rawHost: string): string {
  if (!rawHost) return '';
  if (rawHost.startsWith('[')) {
    const endIdx = rawHost.indexOf(']');
    return endIdx > 0 ? rawHost.slice(0, endIdx + 1) : rawHost;
  }
  return rawHost.split(':')[0] ?? '';
}

function resolveRequestCanonicalOrigin(req: Request): string {
  const rawHost = getRequestHost(req);
  if (!rawHost) return CANONICAL_ORIGIN;
  return normalizeCanonicalOrigin(`https://${rawHost}`);
}

const app = express();
app.set('trust proxy', 1);
app.use(compression({ threshold: 512 }));
app.use(express.json({ limit: '16kb' }));

// Server-side HTTPS enforcement, www->non-www normalization, 301/307 redirects, and slash/case canonicalization
app.use((req: Request, res: Response, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  const reqPath = req.path;
  const rawHost = getRequestHost(req);
  const hostname = getHostnameOnly(rawHost);
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const isNonLocal = Boolean(hostname) && !isLocalOrPreviewHost(hostname);
  const needsHttpsRedirect = isNonLocal && forwardedProto === 'http';
  const needsNonWwwRedirect = hostname.startsWith('www.');

  if (isStaticOrInternalPath(reqPath)) {
    if (reqPath.toLowerCase() === '/index.html') {
      const target = needsHttpsRedirect || needsNonWwwRedirect
        ? `https://${hostname.replace(/^www\./i, '')}/`
        : '/';
      res.redirect(301, target);
      return;
    }
    if (needsHttpsRedirect || needsNonWwwRedirect) {
      const bareHost = hostname.replace(/^www\./i, '');
      res.redirect(301, `https://${bareHost}${req.originalUrl}`);
      return;
    }
    next();
    return;
  }

  const normalized = normalizePathname(reqPath);
  const queryStart = req.originalUrl.indexOf('?');
  const querySuffix = queryStart >= 0 ? req.originalUrl.slice(queryStart) : '';

  const permanentTarget = PERMANENT_PATH_REDIRECTS[normalized];
  if (permanentTarget) {
    const target =
      needsHttpsRedirect || needsNonWwwRedirect
        ? `https://${hostname.replace(/^www\./i, '')}${permanentTarget}`
        : permanentTarget;
    res.redirect(301, target);
    return;
  }

  const temporaryTarget = TEMPORARY_PATH_REDIRECTS[normalized];
  if (temporaryTarget) {
    const target =
      needsHttpsRedirect || needsNonWwwRedirect
        ? `https://${hostname.replace(/^www\./i, '')}${temporaryTarget}`
        : temporaryTarget;
    res.redirect(307, target);
    return;
  }

  if (needsHttpsRedirect || needsNonWwwRedirect || reqPath !== normalized) {
    const targetPath = `${normalized}${querySuffix}`;
    const target =
      needsHttpsRedirect || needsNonWwwRedirect
        ? `https://${hostname.replace(/^www\./i, '')}${targetPath}`
        : targetPath;
    res.redirect(301, target);
    return;
  }

  next();
});

// Dynamic XML Sitemap (Google Sitemap 0.9 protocol — canonical HTTPS URLs only)
app.get('/sitemap.xml', (req: Request, res: Response) => {
  const origin = resolveRequestCanonicalOrigin(req);
  const xml = buildSitemapXml(origin);
  res
    .status(200)
    .set({
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    })
    .send(xml);
});

// Dynamic robots.txt (RFC 9309 — allows public pages/assets, blocks private/internal paths)
app.get('/robots.txt', (req: Request, res: Response) => {
  const origin = resolveRequestCanonicalOrigin(req);
  const txt = buildRobotsTxt(origin);
  res
    .status(200)
    .set({
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    })
    .send(txt);
});

// Health endpoint (HTTP 200)
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', service: 'varelion-house' });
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

// Unknown /api/* routes always return HTTP 404 JSON instead of HTML fallback
app.all('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Production static Vite serving with strict HTTP 200 + dynamic per-route canonicals, and HTTP 404 for missing pages
if (IS_PRODUCTION || IS_VERCEL) {
  const distDir = path.resolve(__dirname, 'dist');
  app.use((req: Request, res: Response, next) => {
    if (req.path === '/_pages' || req.path.startsWith('/_pages/')) {
      res.status(404).sendFile(path.join(distDir, '404.html'));
      return;
    }
    next();
  });
  app.use(
    express.static(distDir, {
      index: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.avif')) {
          res.setHeader('Content-Type', 'image/avif');
        } else if (filePath.endsWith('.webp')) {
          res.setHeader('Content-Type', 'image/webp');
        } else if (filePath.endsWith('.woff2')) {
          res.setHeader('Content-Type', 'font/woff2');
        }
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else if (
          filePath.endsWith(`${path.sep}sitemap.xml`) ||
          filePath.endsWith(`${path.sep}robots.txt`)
        ) {
          res.setHeader(
            'Cache-Control',
            'public, max-age=3600, stale-while-revalidate=86400'
          );
        }
      },
    })
  );

  app.get('*', async (req: Request, res: Response, next) => {
    if (!/\.[a-z0-9]+$/i.test(req.path) && ALL_VALID_CANONICAL_PATHS.has(req.path)) {
      try {
        const origin = resolveRequestCanonicalOrigin(req);
        const canonicalUrl = `${origin}${req.path}`;
        const templateFile =
          req.path === '/'
            ? path.join(distDir, 'index.html')
            : path.join(distDir, '_pages', `${req.path.slice(1)}.html`);
        const rawHtml = await fs.readFile(templateFile, 'utf-8');
        const renderedHtml = applyRouteHeadToHtml(rawHtml, req.path, origin);
        res
          .status(200)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'public, max-age=0, must-revalidate',
            Link: `<${canonicalUrl}>; rel="canonical"`,
          })
          .send(renderedHtml);
      } catch (err) {
        next(err);
      }
      return;
    }

    res.status(404).sendFile(path.join(distDir, '404.html'));
  });
}

async function startLocalServer() {
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    // Serve Vite assets and module transforms
    app.use(vite.middlewares);

    // Explicitly enforce real HTTP 200 + dynamic per-route canonicals vs HTTP 404 in development
    app.get('*', async (req: Request, res: Response, next) => {
      if (isStaticOrInternalPath(req.path)) {
        res.status(404).type('text/plain').send('Not Found');
        return;
      }

      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawHtml = await fs.readFile(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);

        if (ALL_VALID_CANONICAL_PATHS.has(req.path)) {
          const origin = resolveRequestCanonicalOrigin(req);
          const canonicalUrl = `${origin}${req.path}`;
          const seoHtml = applyRouteHeadToHtml(transformed, req.path, origin);
          res
            .status(200)
            .set({
              'Content-Type': 'text/html; charset=utf-8',
              Link: `<${canonicalUrl}>; rel="canonical"`,
            })
            .end(seoHtml);
          return;
        }

        const notFoundHtml = applyNotFoundHeadToHtml(transformed);
        res.status(404).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(notFoundHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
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

export default app;
