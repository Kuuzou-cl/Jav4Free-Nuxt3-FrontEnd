<template>
    <AdminItemForm :item="item" label="JAVs" :title="jav.code" :site="jav.hide ? '' : javPath(jav.code)">
        <template #media><MediaThumb :src="jav.poster ?? ''" :label="jav.code" eager /></template>

        <div v-if="notes.length" class="jav-edit__notes">
            <TriangleAlert :size="18" />
            <ul>
                <li v-for="note in notes" :key="note">{{ note }}</li>
            </ul>
        </div>

        <UiInput v-model="form.title" label="Title" maxlength="500" autocomplete="off" />
        <div class="jav-edit__date">
            <UiInput v-model="form.release_date" label="Release date" type="date" min="1000-01-01" max="9999-12-31" />
        </div>
        <AdminPicker v-model="form.idols" label="Idols" placeholder="Add an idol" :options="jav.options.idols" />
        <AdminPicker v-model="form.categories" label="Categories" placeholder="Add a category" :options="jav.options.categories" />

        <div class="form-check form-switch">
            <input :id="publishedId" v-model="form.published" class="form-check-input" type="checkbox" role="switch">
            <label :for="publishedId" class="form-check-label">Published <span class="jav-edit__hint">(visible on the site)</span></label>
        </div>
    </AdminItemForm>
</template>

<script setup>
import { TriangleAlert } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });

const publishedId = useId();

const ids = (list) => list.map(({ id }) => id).sort((a, b) => a - b);
const valuesOf = (row) => ({
    title: row.title ?? '',
    release_date: row.release_date ?? '',
    idols: ids(row.idols),
    categories: ids(row.categories),
    published: !row.hide,
});

const sameIds = (a, b) => a.length === b.length && a.every((id) => b.includes(id));

const item = await useAdminItem('javs', valuesOf, ({ title, release_date, idols, categories, published }, before) => ({
    ...(title.trim() !== before.title.trim() && { title }),
    ...(release_date !== before.release_date && { release_date: release_date || null }),
    ...(!sameIds(idols, before.idols) && { idols }),
    ...(!sameIds(categories, before.categories) && { categories }),
    ...(published !== before.published && { hide: !published }),
}));
const { saved: jav, form } = item;
usePageSeo(() => ({ title: `Admin: ${jav.value.code}`, description: 'Administration of Jav4Free.', path: '/admin/javs', index: false }));

const notes = computed(() => [
    ...(jav.value.video ? [] : ['It has no video yet.']),
    ...(jav.value.poster ? [] : ['It has no cover yet.']),
    ...jav.value.warnings,
]);
</script>

<style scoped lang="scss">
.jav-edit__date :deep(input) {
    max-width: 200px;
    color-scheme: dark;
}

.jav-edit__notes {
    display: flex;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-card);
    background: var(--color-warning-subtle);
    color: var(--color-warning);

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
        overflow-wrap: anywhere;
    }
}

.jav-edit__hint {
    color: var(--color-text-secondary);
}
</style>
