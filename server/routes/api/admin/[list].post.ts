// Creates an item of a list. The API checks the session and the values.
const CREATABLE = ['categories', 'idols'];

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const list = getRouterParam(event, 'list') ?? '';
  if (!CREATABLE.includes(list)) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, `/${list}`, 'POST', Object(await readBody(event)));
});
