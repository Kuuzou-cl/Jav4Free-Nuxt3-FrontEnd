<template>
    <AdminItemForm :item="item" label="Categories" :title="category.name" :site="category.published ? categoryPath(category.name) : ''" media="none">
        <AdminNameFields v-model:name="form.name" :saved="category" :maxlength="100" />
        <template #after>
            <AdminMerge v-if="!category.fixedName" list="categories" :saved="category" :disabled="item.changed.value" />
        </template>
    </AdminItemForm>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });

const item = await useAdminItem(
    'categories',
    ({ name }) => ({ name }),
    ({ name }, before) => (name.trim() !== before.name ? { name } : {}),
);
const { saved: category, form } = item;
usePageSeo(() => ({ title: `Admin: ${category.value.name}`, description: 'Administration of Jav4Free.', path: '/admin/categories', index: false }));
</script>
