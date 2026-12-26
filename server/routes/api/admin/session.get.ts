// Who is logged in: { user }, null for a visitor.
export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  return { user: await getAdminUser(event) };
});
