<template>
    <AdminList title="JAVs" search-label="Search by code, title or idol" :columns="COLUMNS" :source="source">
        <template #poster="{ row }">
            <MediaThumb class="jav-cover" :src="row.poster ?? ''" :label="row.code" />
        </template>
        <template #code="{ row }">
            <NuxtLink v-if="!row.hide" :to="javPath(row.code)" class="jav-code">{{ row.code }}</NuxtLink>
            <span v-else class="jav-code">{{ row.code }}</span>
        </template>
        <template #title="{ row }"><span class="jav-text jav-text--title" :title="row.title">{{ row.title || '—' }}</span></template>
        <template #idols="{ row }"><span class="jav-text" :title="row.idols.join(', ')">{{ row.idols.join(', ') || '—' }}</span></template>
        <template #categories="{ row }">
            <span class="jav-text jav-text--muted" :title="row.categories.join(', ')">{{ row.categories.join(', ') || '—' }}</span>
        </template>
        <template #release_date="{ row }"><span class="jav-date">{{ row.release_date ?? '—' }}</span></template>
        <template #hide="{ row }">
            <span class="jav-status" :class="{ 'is-published': !row.hide }">{{ row.hide ? 'Hidden' : 'Published' }}</span>
            <span v-if="row.missing" class="jav-missing">Missing: {{ row.missing }}</span>
        </template>
        <template #edit="{ row }">
            <UiIconButton :to="`/admin/javs/${row.id}`" :label="`Edit ${row.code}`" size="sm">
                <template #default="{ size }"><Pencil :size="size" /></template>
            </UiIconButton>
        </template>
    </AdminList>
</template>

<script setup>
import { Pencil } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: JAVs', description: 'Administration of Jav4Free.', path: '/admin/javs', index: false });

const COLUMNS = [
    { key: 'poster', label: 'Cover' },
    { key: 'code', label: 'Code' },
    { key: 'title', label: 'Title' },
    { key: 'idols', label: 'Idols' },
    { key: 'categories', label: 'Categories' },
    { key: 'release_date', label: 'Release date' },
    { key: 'views', label: 'Views', number: true },
    { key: 'hide', label: 'Status' },
    { key: 'edit', label: 'Edit' },
];

const source = await useAdminList('javs', [
    { value: 'added', label: 'Last added' },
    { value: 'release', label: 'Release date' },
    { value: 'views', label: 'Most viewed' },
    { value: 'code', label: 'Code' },
], [
    { value: 'all', label: 'All' },
    { value: 'published', label: 'Published' },
    { value: 'hidden', label: 'Hidden' },
    { value: 'incomplete', label: 'Incomplete' },
]);
</script>

<style scoped lang="scss">
.jav-cover {
    width: 88px;
    border-radius: var(--radius-sm);
}

.jav-code {
    font-weight: var(--font-weight-semibold);
    white-space: nowrap;
}

.jav-text {
    display: -webkit-box;
    overflow: hidden;
    min-width: 140px;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
}

.jav-text--title {
    min-width: 220px;
}

.jav-text--muted {
    color: var(--color-text-secondary);
}

.jav-date {
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
}

.jav-status {
    display: inline-block;
    padding: 2px var(--space-2);
    border-radius: var(--radius-pill);
    background: var(--color-surface-elevated);
    color: var(--color-text-secondary);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);

    &.is-published {
        background: var(--color-success-subtle);
        color: var(--color-success);
    }
}

.jav-missing {
    display: block;
    min-width: 120px;
    margin-top: var(--space-1);
    color: var(--color-warning);
    font-size: var(--font-size-xs);
}
</style>
