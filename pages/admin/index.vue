<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Admin">
            <template #actions>
                <UiButton :loading="leaving" @click="logOut">
                    <template #icon="{ size }"><LogOut :size="size" /></template>
                    Log out
                </UiButton>
            </template>
        </UiSectionHeader>
        <UiEmptyState title="Nothing to manage yet" description="Idols and categories will be managed from here." />
    </div>
</template>

<script setup>
import { LogOut } from '@lucide/vue';

definePageMeta({ ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin', description: 'Administration of Jav4Free.', path: '/admin', index: false });

const leaving = ref(false);

async function logOut() {
    leaving.value = true;
    try {
        await $fetch('/api/admin/session', { method: 'DELETE' });
        await navigateTo('/', { replace: true });
    } finally {
        leaving.value = false;
    }
}
</script>
