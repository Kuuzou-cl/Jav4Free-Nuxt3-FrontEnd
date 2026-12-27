// Starts a scheduled script now. The API checks the session.
export default defineEventHandler((event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const { list, id = '' } = getRouterParams(event);
  if (list !== 'scripts' || !/^[a-z0-9-]+$/.test(id)) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, `/scripts/${id}/run`, 'POST');
});
