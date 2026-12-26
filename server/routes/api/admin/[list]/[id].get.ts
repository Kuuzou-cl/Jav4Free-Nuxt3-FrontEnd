// One item of a list, for its form in the admin area.
export default defineEventHandler((event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  return useAdminApi(event, adminItemPath(event));
});
