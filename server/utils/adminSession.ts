// Session of the administrators. The API keeps the accounts and the sessions in its database;
// here there is only a cookie with the token of the session, which JavaScript cannot read.
import type { H3Event } from 'h3';

const COOKIE = 'admin';

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';

/** Calls the API. null if it answers 401: wrong password, or a session that is over. */
async function callApi<T>(event: H3Event, path: string, options: { method: Method, body?: object, query?: object, token?: string }): Promise<T | null> {
  const { token, ...rest } = options;
  try {
    return await $fetch<T>(`/admin${path}`, {
      ...rest,
      baseURL: useRuntimeConfig(event).apiInternalUrl,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      retry: 0,
      timeout: 10000,
    }) as T;
  } catch (error) {
    const { statusCode, message, data } = error as { statusCode?: number, message: string, data?: { message?: string } };
    if (statusCode === 401) return null;
    if (statusCode === 400 || statusCode === 404 || statusCode === 409) throw createError({ statusCode, message: data?.message });
    console.error('Admin:', message);
    throw createError({ statusCode: 503, statusMessage: 'Service Unavailable' });
  }
}

/** Name of the administrator who makes the request, or null. */
export async function getAdminUser(event: H3Event): Promise<string | null> {
  const token = getCookie(event, COOKIE);
  if (!token) return null;
  return (await callApi<{ user: string }>(event, '/session', { method: 'GET', token }))?.user ?? null;
}

/** Reads from the administration of the API, or sends `body` to change something. A 401 without a session. */
export async function useAdminApi(event: H3Event, path: string, method: Method = 'GET', body?: object): Promise<unknown> {
  const token = getCookie(event, COOKIE);
  const response = token ? await callApi(event, path, { method, token, body, query: getQuery(event) }) : null;
  if (!response) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  return response;
}

/** Starts the session if the user and password are right, and returns the name of the user. */
export async function logInAdmin(event: H3Event, user: string, password: string): Promise<string | null> {
  const session = await callApi<{ user: string, token: string, maxAge: number }>(event, '/session', { method: 'POST', body: { user, password } });
  if (!session) return null;
  if (!session.token) {
    // The public /api of the site, which does not give the token (README.md, Administrators).
    console.error('Admin session: NUXT_API_INTERNAL_URL has to be the API itself');
    throw createError({ statusCode: 503, statusMessage: 'Service Unavailable' });
  }
  setCookie(event, COOKIE, session.token, {
    path: '/', httpOnly: true, sameSite: 'strict', secure: !import.meta.dev, maxAge: session.maxAge,
  });
  return session.user;
}

export async function logOutAdmin(event: H3Event) {
  const token = getCookie(event, COOKIE);
  deleteCookie(event, COOKIE, { path: '/' });
  if (token) await callApi(event, '/session', { method: 'DELETE', token });
}
