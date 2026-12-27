// One item of a list: for its form in the admin area or, of the scripts, with its code.
export default defineEventHandler((event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const { list, id = '' } = getRouterParams(event);
  if (list === 'scripts' && /^[a-z0-9-]+$/.test(id)) return useAdminApi(event, `/scripts/${id}`);
  return useAdminApi(event, adminItemPath(event));
});
