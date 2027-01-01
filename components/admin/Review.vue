<template>
    <section class="admin-review" aria-labelledby="review-title">
        <h2 id="review-title" class="admin-review__title">Mark JAVs as reviewed</h2>
        <p class="admin-review__text">
            {{ videoCount(javs.unreviewed) }} not reviewed yet. Once reviewed, a video is no longer listed as incomplete, whatever it misses.
        </p>
        <div>
            <UiButton variant="primary" :disabled="!javs.unreviewed" @click="modal.show()">
                <template #icon="{ size }"><CheckCheck :size="size" /></template>
                Mark all as reviewed
            </UiButton>
        </div>
        <p class="admin-review__done" role="status">{{ result }}</p>

        <UiModal :id="MODAL" title="Mark all as reviewed?" description="This cannot be undone from here.">
            <ul class="admin-review__effects">
                <li>{{ videoCount(javs.unreviewed) }} will be marked, hidden ones too.</li>
                <li>{{ videoCount(javs.incomplete) }} will leave the list of incomplete ones, with what they miss still missing.</li>
                <li>Those added later will start as not reviewed.</li>
            </ul>
            <p v-if="error" class="admin-review__error" role="alert">{{ error }}</p>
            <template #footer>
                <UiButton variant="ghost" data-bs-dismiss="modal">Cancel</UiButton>
                <UiButton variant="primary" :loading="marking" @click="markAll">Mark all</UiButton>
            </template>
        </UiModal>
    </section>
</template>

<script setup>
import { CheckCheck } from '@lucide/vue';

defineProps({
    javs: { type: Object, required: true }, // the counts of the summary
});
const emit = defineEmits(['reviewed']); // with the new summary

const MODAL = 'review-modal';
const modal = useModal(MODAL);
const marking = ref(false);
const result = ref('');
const error = ref('');

async function markAll() {
    if (marking.value) return;
    marking.value = true;
    result.value = '';
    error.value = '';
    try {
        const { Response } = await $fetch('/api/admin/javs/review', { method: 'POST' });
        modal.hide();
        result.value = `${videoCount(Response.count)} marked as reviewed.`;
        emit('reviewed', Response.summary);
    } catch (e) {
        if (e?.statusCode === 401) error.value = 'Your session is over. Log in again.';
        else error.value = 'They could not be marked. Please try again.';
    } finally {
        marking.value = false;
    }
}
</script>

<style scoped lang="scss">
.admin-review {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    margin-top: var(--space-6);
    padding: var(--space-5);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.admin-review__title {
    margin: 0;
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
}

.admin-review__text {
    margin: 0;
    color: var(--color-text-secondary);
}

.admin-review__done {
    margin: 0;
    color: var(--color-success);

    /* Always in the page, so that it is announced, but without its gap. */
    &:empty {
        margin-top: calc(var(--space-4) * -1);
    }
}

.admin-review__effects {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    margin: 0;
    padding-left: var(--space-5);
}

.admin-review__error {
    margin: var(--space-4) 0 0;
    color: var(--color-error);
}
</style>
