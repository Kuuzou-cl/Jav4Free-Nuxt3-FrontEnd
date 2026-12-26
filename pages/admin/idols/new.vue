<template>
    <AdminItemForm :item="item" label="Idols" title="New idol" media="portrait">
        <template #media><MediaThumb ratio="portrait" :src="form.poster.trim()" eager /></template>

        <UiInput v-model="form.name" label="Name" maxlength="150" autocomplete="off" required hint="Surname first, as in Mikami Yua: the scripts look for her by this name." />
        <AdminPortraitField v-model="form.poster" />
    </AdminItemForm>
</template>

<script setup>
definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: New idol', description: 'Administration of Jav4Free.', path: '/admin/idols/new', index: false });

const item = useAdminNewItem('idols', ['name', 'poster']);
const { form } = item;
</script>
