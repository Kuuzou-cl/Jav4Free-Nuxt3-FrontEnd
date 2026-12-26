<template>
    <AdminItemForm :item="item" label="Categories" title="New category" media="none">
        <UiInput v-model="form.name" label="Name" maxlength="100" autocomplete="off" required hint="Visitors see it once it has published videos." />
    </AdminItemForm>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: New category', description: 'Administration of Jav4Free.', path: '/admin/categories/new', index: false });

const item = useAdminNewItem('categories', ['name']);
const { form } = item;
</script>
