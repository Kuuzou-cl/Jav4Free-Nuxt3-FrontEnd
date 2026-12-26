// Log in. nginx limits the attempts (deploy/nginx.conf).
const MAX_LENGTH = 200;

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store');
  const { user, password } = Object(await readBody(event));
  if (typeof user !== 'string' || typeof password !== 'string' || user.length > MAX_LENGTH || password.length > MAX_LENGTH) {
    throw createError({ statusCode: 400, statusMessage: 'Bad Request' });
  }
  const name = await logInAdmin(event, user, password);
  if (!name) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  return { user: name };
});
