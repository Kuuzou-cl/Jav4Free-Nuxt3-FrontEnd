<template>
    <AdminItemForm :item="item" label="Idols" :title="idol.name" :site="idol.published ? idolPath(idol.name) : ''" media="portrait">
        <template #media><MediaThumb ratio="portrait" :src="form.poster.trim()" :label="idol.name" eager /></template>

        <AdminNameFields v-model:name="form.name" :saved="idol" :maxlength="150">
            <UiInput
                v-model="form.poster"
                label="Portrait address"
                type="url"
                placeholder="https://"
                maxlength="500"
                autocomplete="off"
                :hint="idol.fixedName ? '' : 'Leave it empty to have one made from a cover, within 2 hours.'"
            />
        </AdminNameFields>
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
