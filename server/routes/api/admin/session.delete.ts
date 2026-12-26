// Log out.
export default defineEventHandler(async (event) => {
  await logOutAdmin(event);
  return sendNoContent(event);
});
