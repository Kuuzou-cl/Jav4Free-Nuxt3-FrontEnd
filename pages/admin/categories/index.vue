<template>
    <AdminList title="Categories" search-label="Search by name" :columns="COLUMNS" :source="source" create-label="New category">
        <template #name="{ row }">
            <NuxtLink v-if="row.published" :to="categoryPath(row.name)">{{ row.name }}</NuxtLink>
            <template v-else>{{ row.name }}</template>
        </template>
    </AdminList>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: Categories', description: 'Administration of Jav4Free.', path: '/admin/categories', index: false });

const COLUMNS = [
    { key: 'name', label: 'Name' },
    { key: 'published', label: 'Published videos', number: true },
    { key: 'hidden', label: 'Hidden videos', number: true },
];

const source = await useAdminList('categories', [
    { value: 'name', label: 'Name' },
    { value: 'videos', label: 'Most videos' },
], [
    { value: 'all', label: 'All' },
    { value: 'empty', label: 'Without videos' },
]);
</script>
