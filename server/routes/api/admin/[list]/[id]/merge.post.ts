// Merges a category or idol into another one. The API checks the session and the values.
export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const path = adminItemPath(event);
  if (path.startsWith('/javs/')) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, `${path}/merge`, 'POST', Object(await readBody(event)));
});
