/** Form to create a category or idol from its text fields. Then it goes to the page of the new one. */
export function useAdminNewItem<K extends string>(list: 'categories' | 'idols', fields: K[]) {
    type Values = Record<K, string>;
    const item = useAdminForm<Values>({
        list,
        valuesOf: (row) => Object.fromEntries(fields.map((field) => [field, row[field] ?? ''])) as Values,
        changesOf: (form, before) => Object.fromEntries(
            fields.filter((field) => form[field].trim() !== before[field]).map((field) => [field, form[field].trim()]),
        ),
        send: (body) => $fetch<{ Response: AdminRow }>(`/api/admin/${list}`, { method: 'POST', body }),
    });
    item.load({});

    async function save() {
        await item.save();
        if (item.saved.value.id) await navigateTo(`/admin/${list}/${item.saved.value.id}`, { replace: true });
    }
    return { ...item, save };
}
