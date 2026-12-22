// Image of an ad of [zone].get.ts.
const MAX_BYTES = 3 * 1024 * 1024;
const TYPES = /^image\/(gif|jpeg|png|webp)$/;

export default defineEventHandler(async (event) => {
  const url = readSpotUrl(event, 'image').replace(/^http:/i, 'https:');
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) }).catch(() => null);
  const type = response?.headers.get('content-type') ?? '';
  if (!response?.ok || !TYPES.test(type) || Number(response.headers.get('content-length')) > MAX_BYTES) {
    await response?.body?.cancel();
    throw createError({ statusCode: 502, statusMessage: 'Bad Gateway' });
  }
  setHeader(event, 'Content-Type', type);
  setHeader(event, 'X-Content-Type-Options', 'nosniff');
  setHeader(event, 'Cache-Control', 'public, max-age=86400');
  return Buffer.from(await response.arrayBuffer());
});
