<template>
    <AdminList title="Idols" search-label="Search by name" :columns="COLUMNS" :source="source" create-label="New idol">
        <template #poster="{ row }">
            <MediaThumb class="idol-portrait" ratio="portrait" :src="row.poster ?? ''" />
        </template>
        <template #name="{ row }">
            <NuxtLink v-if="row.published" :to="idolPath(row.name)">{{ row.name }}</NuxtLink>
            <template v-else>{{ row.name }}</template>
            <span v-if="!row.poster" class="idol-missing">Without portrait</span>
        </template>
    </AdminList>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: Idols', description: 'Administration of Jav4Free.', path: '/admin/idols', index: false });

const COLUMNS = [
    { key: 'poster', label: 'Portrait' },
    { key: 'name', label: 'Name' },
    { key: 'published', label: 'Published videos', number: true },
    { key: 'hidden', label: 'Hidden videos', number: true },
];

const source = await useAdminList('idols', [
    { value: 'name', label: 'Name' },
    { value: 'videos', label: 'Most videos' },
], [
    { value: 'all', label: 'All' },
    { value: 'no-poster', label: 'Without portrait' },
    { value: 'empty', label: 'Without videos' },
]);
</script>

<style scoped lang="scss">
.idol-portrait {
    width: 48px;
    border-radius: var(--radius-sm);
}

.idol-missing {
    display: block;
    color: var(--color-warning);
    font-size: var(--font-size-xs);
}
</style>
