/**
 * Form to edit an item, the one of the `id` of the address. Only what is different is sent: a
 * scheduled script may have filled in the rest. See useAdminForm for `valuesOf` and `changesOf`.
 */
export async function useAdminItem<T extends object>(
    list: AdminList,
    valuesOf: (row: AdminRow) => T,
    changesOf: (form: T, before: T) => AdminRow,
) {
    const endpoint = `/api/admin/${list}/${encodeURIComponent(String(useRoute().params.id))}`;
    const item = useAdminForm({
        list,
        valuesOf,
        changesOf,
        send: (body) => $fetch<{ Response: AdminRow }>(endpoint, { method: 'PATCH', body }),
    });

    const { data, error } = await useFetch<{ Response: AdminRow }>(endpoint);
    if (error.value) throw error.value.statusCode === 404 ? deadEndError() : loadFailedError();
    item.load(data.value!.Response);
    return item;
}
