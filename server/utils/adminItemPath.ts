import type { H3Event } from 'h3';

const EDITABLE = ['javs', 'categories', 'idols'];

/** Path in the API of the item of /api/admin/[list]/[id], or a 404. */
export function adminItemPath(event: H3Event): string {
  const { list = '', id = '' } = getRouterParams(event);
  if (!EDITABLE.includes(list) || !/^\d+$/.test(id)) throw createError({ statusCode: 404, statusMessage: 'Not Found' });
  return `/${list}/${id}`;
}
