// Visits and clicks for the statistics (plugins/visits.client.ts), handed over to Umami, which
// only listens on the server's loopback interface (scripts/stats-setup.sh). The browser talks
// to this site only.
const MAX_BYTES = 4 * 1024;

const text = (value: unknown, max: number): string | undefined =>
  (typeof value === 'string' && value ? value.slice(0, max) : undefined);

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  // Written by nginx (deploy/nginx.conf). Umami gets the country and city from it and does not store it.
  const ip = getHeader(event, 'x-real-ip');
  const raw = await readRawBody(event);
  if (!raw || raw.length > MAX_BYTES) throw createError({ statusCode: 400, statusMessage: 'Bad Request' });
  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Bad Request' });
  }

  const url = text(body.url, 500);
  if (!url?.startsWith('/')) throw createError({ statusCode: 400, statusMessage: 'Bad Request' });
  if (!ip) return sendNoContent(event);

  const { statsUrl, statsWebsiteId, public: { siteUrl } } = useRuntimeConfig(event);
  const seconds = Number(body.seconds);
  const data = {
    to: text(body.to, 500),
    seconds: Number.isFinite(seconds) && seconds > 0 ? Math.min(Math.round(seconds), 86400) : undefined,
  };
  const cache = text(body.cache, 2000);

  // Without the statistics the site works all the same.
  const response = await fetch(`${statsUrl}/api/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': getHeader(event, 'user-agent') ?? '',
      'X-Real-IP': ip,
      ...(cache && { 'x-umami-cache': cache }),
    },
    body: JSON.stringify({
      type: 'event',
      payload: {
        website: statsWebsiteId,
        hostname: new URL(siteUrl).hostname,
        url,
        referrer: text(body.referrer, 500),
        screen: text(body.screen, 11),
        language: text(body.language, 35),
        name: text(body.name, 50),
        data: data.to || data.seconds ? data : undefined,
      },
    }),
    signal: AbortSignal.timeout(3000),
  }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

  return response?.cache ? { cache: response.cache } : sendNoContent(event);
});
