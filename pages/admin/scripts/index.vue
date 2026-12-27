<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Scripts" subtitle="What the server runs by itself, and how to run it now, from here or by hand on the VPS." />
        <ul class="scripts">
            <li v-for="script in scripts" :key="script.name" class="scripts__card">
                <div class="scripts__header">
                    <h2 class="scripts__name"><NuxtLink :to="`/admin/scripts/${script.id}`">{{ script.name }}</NuxtLink></h2>
                    <span class="scripts__schedule"><Clock :size="14" /> {{ script.schedule }}</span>
                </div>
                <AdminScriptInfo :script="script" />
                <AdminScriptRun :name="script.name" :running="isRunning(script)" :error="errors[script.id]" @run="run(script)" />
            </li>
        </ul>
    </div>
</template>

<script setup>
import { Clock } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: Scripts', description: 'Administration of Jav4Free.', path: '/admin/scripts', index: false });

const scripts = await useListFetch('/admin/scripts', {});
const { run, isRunning, errors } = useScriptRuns(scripts);
</script>

<style scoped lang="scss">
.scripts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 460px), 1fr));
    gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    list-style: none;
}

.scripts__card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 0;
    padding: var(--space-5);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.scripts__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
}

.scripts__name {
    margin: 0;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);

    a {
        color: var(--color-text);

        &:hover {
            color: var(--color-primary-light);
        }
    }
}

.scripts__schedule {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: 2px var(--space-2);
    border-radius: var(--radius-pill);
    background: var(--color-primary-subtle);
    color: var(--color-primary-light);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
}
</style>
