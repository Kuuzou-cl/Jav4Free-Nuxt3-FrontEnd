// Saves the form of an item. The API checks the session and the values.
export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const path = adminItemPath(event);
  return useAdminApi(event, path, 'PATCH', Object(await readBody(event)));
});
