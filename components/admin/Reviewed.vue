<template>
    <div class="admin-reviewed">
        <p class="admin-reviewed__state" :class="{ 'is-error': error }" role="status">
            <template v-if="error">{{ error }}</template>
            <template v-else-if="reviewed"><CheckCheck :size="16" /> Reviewed</template>
        </p>
        <UiButton v-if="reviewed" variant="ghost" size="sm" :loading="saving" aria-label="Undo: mark as not reviewed" @click="mark(false)">Undo</UiButton>
        <UiButton v-else size="sm" :loading="saving" title="It will no longer be listed as incomplete, whatever it misses" @click="mark(true)">
            <template #icon="{ size }"><CheckCheck :size="size" /></template>
            Mark as reviewed
        </UiButton>
    </div>
</template>

<script setup>
import { CheckCheck } from '@lucide/vue';

// Saved at once and by itself: what is being changed in the form stays there, unsaved.
const props = defineProps({
    id: { type: Number, required: true }, // of the JAV
    reviewed: { type: Boolean, required: true },
});
const emit = defineEmits(['change']); // with the new value

const saving = ref(false);
const error = ref('');

async function mark(reviewed) {
    if (saving.value) return;
    saving.value = true;
    error.value = '';
    try {
        const { Response } = await $fetch(`/api/admin/javs/${props.id}`, { method: 'PATCH', body: { reviewed } });
        emit('change', Boolean(Response.reviewed));
    } catch (e) {
        if (e?.statusCode === 401) error.value = 'Your session is over. Log in again.';
        else if (e?.statusCode === 404) error.value = 'It no longer exists.';
        else error.value = 'It could not be saved. Please try again.';
    } finally {
        saving.value = false;
    }
}
</script>

<style scoped lang="scss">
.admin-reviewed {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2);
}

.admin-reviewed__state {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    margin: 0;
    color: var(--color-success);
    font-size: var(--font-size-sm);

    &:empty {
        display: none;
    }

    &.is-error {
        color: var(--color-error);
    }
}
</style>
