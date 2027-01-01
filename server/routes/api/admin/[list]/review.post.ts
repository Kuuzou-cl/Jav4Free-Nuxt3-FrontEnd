// Marks every JAV as reviewed. The API checks the session.
export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  if (getRouterParam(event, 'list') !== 'javs') throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, '/javs/review', 'POST');
});
