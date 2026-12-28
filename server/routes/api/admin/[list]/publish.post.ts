// Publishes a number of hidden JAVs. The API checks the session and the number.
export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  if (getRouterParam(event, 'list') !== 'javs') throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, '/javs/publish', 'POST', Object(await readBody(event)));
});
