// What the pages of the admin area read. Only with an open session.
const LISTS = ['summary', 'javs', 'categories', 'idols', 'scripts'];

export default defineEventHandler((event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const list = getRouterParam(event, 'list') ?? '';
  if (!LISTS.includes(list)) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return useAdminApi(event, `/${list}`);
});
