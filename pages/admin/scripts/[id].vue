<template>
    <div class="page">
        <UiButton to="/admin/scripts" variant="ghost" size="sm" class="script-page__back">
            <template #icon="{ size }"><ArrowLeft :size="size" /></template>
            Scripts
        </UiButton>
        <UiSectionHeader :level="1" :title="script.name" :subtitle="script.schedule">
            <template #actions><AdminScriptRun :name="script.name" :running="isRunning(script)" :error="errors[script.id]" @run="run(script)" /></template>
        </UiSectionHeader>
        <AdminScriptInfo :script="script" class="script-page__info" />

        <section class="page-section" aria-labelledby="script-code">
            <UiSectionHeader id="script-code" title="Code" :subtitle="others.length ? 'The script and, below it, the files of its folder that it uses.' : ''" />
            <div class="script-page__files">
                <details v-for="(file, index) in script.files" :key="file.name" class="script-page__file" :open="index === 0">
                    <summary class="script-page__name"><ChevronRight class="script-page__arrow" :size="16" /> {{ file.name }}</summary>
                    <AdminCode v-if="file.code !== null" :name="file.name" :code="file.code" />
                    <p v-else class="script-page__none">This file could not be read on the server.</p>
                </details>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ArrowLeft, ChevronRight } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });

const { data, error } = await useFetch(`/api/admin/scripts/${encodeURIComponent(useRoute().params.id)}`);
if (error.value) throw error.value.statusCode === 404 ? deadEndError() : loadFailedError();

const scripts = shallowRef([data.value.Response]);
const script = computed(() => scripts.value[0]);
const others = computed(() => script.value.files.slice(1));
const { run, isRunning, errors } = useScriptRuns(scripts);

usePageSeo({ title: `Admin: ${script.value.name}`, description: 'Administration of Jav4Free.', path: '/admin/scripts', index: false });
</script>

<style scoped lang="scss">
.script-page__back {
    margin-bottom: var(--space-3);
}

.script-page__info {
    max-width: 800px;
    margin-bottom: var(--space-8);
}

.script-page__files {
    display: grid;
    gap: var(--space-3);
}

.script-page__file {
    min-width: 0;
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.script-page__name {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    font-weight: var(--font-weight-semibold);
    list-style: none;
    cursor: pointer;

    &::-webkit-details-marker {
        display: none;
    }

    &:hover {
        background: var(--color-surface-hover);
    }
}

.script-page__file[open] .script-page__arrow {
    transform: rotate(90deg);
}

.script-page__none {
    margin: 0;
    padding: var(--space-4);
    border-top: 1px solid var(--color-border);
    color: var(--color-text-secondary);
}
</style>
