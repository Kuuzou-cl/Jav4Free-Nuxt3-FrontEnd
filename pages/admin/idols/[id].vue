<template>
    <AdminItemForm :item="item" label="Idols" :title="idol.name" :site="idol.published ? idolPath(idol.name) : ''" media="portrait">
        <template #media><MediaThumb ratio="portrait" :src="form.poster.trim()" :label="idol.name" eager /></template>

        <AdminNameFields v-model:name="form.name" :saved="idol" :maxlength="150">
            <AdminPortraitField v-model="form.poster" :automatic="!idol.fixedName" />
        </AdminNameFields>
        <template #after>
            <AdminMerge v-if="!idol.fixedName" list="idols" :saved="idol" :disabled="item.changed.value" />
        </template>
    </AdminItemForm>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });

const item = await useAdminItem(
    'idols',
    ({ name, poster }) => ({ name, poster: poster ?? '' }),
    ({ name, poster }, before) => ({
        ...(name.trim() !== before.name && { name }),
        ...(poster.trim() !== before.poster && { poster: poster.trim() || null }),
    }),
);
const { saved: idol, form } = item;
usePageSeo(() => ({ title: `Admin: ${idol.value.name}`, description: 'Administration of Jav4Free.', path: '/admin/idols', index: false }));
</script>
