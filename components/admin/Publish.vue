<template>
    <section class="admin-publish" aria-labelledby="publish-title">
        <h2 id="publish-title" class="admin-publish__title">Publish hidden JAVs</h2>
        <p class="admin-publish__text">
            The last added go first, even if they are incomplete. {{ videoCount(available) }} can be published.
            <template v-if="javs.held">{{ javs.held.toLocaleString('en') }} with a blocked word must be reviewed and published one by one.</template>
        </p>
        <form class="admin-publish__form" @submit.prevent="publish">
            <UiInput v-model="count" label="How many" type="number" min="1" :max="available" step="1" inputmode="numeric" required :disabled="!available" />
            <UiButton type="submit" variant="primary" :loading="publishing" :disabled="!available">
                <template #icon="{ size }"><Eye :size="size" /></template>
                Publish
            </UiButton>
        </form>
        <p v-if="error" class="admin-publish__error" role="alert">{{ error }}</p>
        <div role="status">
            <template v-if="published">
                <p class="admin-publish__done">{{ videoCount(published.length) }} published.</p>
                <ul v-if="published.length" class="admin-publish__codes">
                    <li v-for="code in published" :key="code"><NuxtLink :to="javPath(code)">{{ code }}</NuxtLink></li>
                </ul>
            </template>
        </div>
    </section>
</template>

<script setup>
import { Eye } from '@lucide/vue';

const props = defineProps({
    javs: { type: Object, required: true }, // the counts of the summary
});
const emit = defineEmits(['published']); // with the new summary

const count = ref('');
const publishing = ref(false);
const published = ref(null); // codes of the last ones
const error = ref('');
const available = computed(() => props.javs.hidden - props.javs.held);

async function publish() {
    if (publishing.value) return;
    publishing.value = true;
    published.value = null;
    error.value = '';
    try {
        const { Response } = await $fetch('/api/admin/javs/publish', { method: 'POST', body: { count: Number(count.value) } });
        published.value = Response.codes;
        count.value = '';
        emit('published', Response.summary);
    } catch (e) {
        if (e?.statusCode === 401) error.value = 'Your session is over. Log in again.';
        else if (e?.statusCode === 400) error.value = 'Write a whole number from 1.';
        else error.value = 'It is not certain that they were published. Reload the page to see the counts before trying again.';
    } finally {
        publishing.value = false;
    }
}
</script>

<style scoped lang="scss">
.admin-publish {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    margin-top: var(--space-6);
    padding: var(--space-5);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.admin-publish__title {
    margin: 0;
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
}

.admin-publish__text {
    margin: 0;
    color: var(--color-text-secondary);
}

.admin-publish__form {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: var(--space-3);
}

.admin-publish__form :deep(.ui-field) {
    width: 140px;
}

.admin-publish__error {
    margin: 0;
    color: var(--color-error);
}

.admin-publish__done {
    margin: 0;
    color: var(--color-success);
}

.admin-publish__codes {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-4);
    overflow-y: auto;
    max-height: 240px;
    margin: var(--space-3) 0 0;
    padding: 0;
    list-style: none;
}
</style>
