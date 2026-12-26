interface Option { value: string, label: string }

/**
 * List of the admin area: its page, search, order and filter live in the query of the address.
 * The first option of `sorts` and `filters` is the default one, and stays out of the address.
 */
export async function useAdminList(name: 'javs' | 'categories' | 'idols', sorts: Option[], filters: Option[]) {
    const route = useRoute();
    const state = computed(() => ({
        page: Math.max(1, Math.trunc(Number(queryText(route.query.page))) || 1),
        q: queryText(route.query.q),
        sort: queryOption(sorts, route.query.sort).value,
        filter: queryOption(filters, route.query.filter).value,
    }));

    /** Address of the list with some changes. Any change but the page goes back to the first one. */
    function to(changes: Partial<typeof state.value>) {
        const { page, q, sort, filter } = { ...state.value, page: 1, ...changes };
        return {
            path: `/admin/${name}`,
            query: {
                q: q || undefined,
                sort: sort === sorts[0]!.value ? undefined : sort,
                filter: filter === filters[0]!.value ? undefined : filter,
                page: page > 1 ? String(page) : undefined,
            },
        };
    }

    const list = await useListFetch(`/admin/${name}`, state);
    return { name, list, state, to, sorts, filters };
}
