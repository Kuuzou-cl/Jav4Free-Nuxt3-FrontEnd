// Click on an ad of [zone].get.ts: on to ExoClick, which counts it and opens the advertiser.
export default defineEventHandler((event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  return sendRedirect(event, readSpotUrl(event, 'link'), 302);
});
