// Signed links for the ads served from this site (server/routes/spot). Without the signature
// anyone could use them to redirect to, or download, any address through this domain.
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { H3Event } from 'h3';

type Kind = 'image' | 'link';

function signature(event: H3Event, kind: Kind, payload: string): Buffer {
  return createHmac('sha256', useRuntimeConfig(event).spotSecret).update(`${kind}:${payload}`).digest();
}

export function signSpotUrl(event: H3Event, kind: Kind, url: string): string {
  const payload = Buffer.from(url).toString('base64url');
  return `${payload}.${signature(event, kind, payload).toString('base64url')}`;
}

// The address inside the `t` parameter; a 404 if this site did not sign it.
export function readSpotUrl(event: H3Event, kind: Kind): string {
  const [payload = '', received = ''] = String(getQuery(event).t ?? '').split('.');
  const given = Buffer.from(received, 'base64url');
  const expected = signature(event, kind, payload);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  }
  return Buffer.from(payload, 'base64url').toString();
}
