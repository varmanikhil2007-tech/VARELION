import crypto from 'node:crypto';

const ALLOWED_ENQUIRY_TYPES = new Set([
  'General Enquiry',
  'Business Partnerships',
  'Distributor Enquiry',
  'Media & Press Enquiry',
  'Supplier Enquiry',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 16 * 1024;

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

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request payload is too large.' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Request payload is too large.' }, 413);
    }
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ error: 'Invalid request format.' }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot anti-spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ error: 'Submission could not be verified.' }, 400);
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
    return jsonResponse(
      {
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      },
      400
    );
  }

  const referenceId = `VRL-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const record = {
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
        return jsonResponse(
          {
            error:
              'The configured external mail relay declined the request. Please try again shortly.',
          },
          502
        );
      }

      return jsonResponse(
        {
          deliveryMode: 'webhook',
          referenceId,
          message: 'Your enquiry has been transmitted to The House of VARELION.',
          detail:
            'Your correspondence passed verification and was dispatched to the configured House mail relay.',
        },
        201
      );
    } catch {
      return jsonResponse(
        {
          error:
            'Could not connect to the configured external mail relay. No confirmation has been issued.',
        },
        502
      );
    }
  }

  return jsonResponse(
    {
      deliveryMode: 'server_queue',
      referenceId,
      message: 'Enquiry validated by the House API.',
      detail:
        'Note: No external email relay is configured in this deployment yet, so an email has not been dispatched externally. Set CONTACT_WEBHOOK_URL in your deployment environment variables to enable live mail forwarding.',
    },
    201
  );
}
