/** Name of the logged in administrator, or null. Only for pages and middleware of the admin area. */
export async function fetchAdminUser(): Promise<string | null> {
    // During SSR, useRequestFetch passes on the cookies of the visitor.
    const { user } = await useRequestFetch()<{ user: string | null }>('/api/admin/session');
    return user;
}
