<template>
    <div :id="id" class="modal fade ui-modal" tabindex="-1" :aria-labelledby="`${id}-title`" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered" :class="{ 'modal-sm': size === 'sm', 'modal-lg': size === 'lg' }">
            <div class="modal-content">
                <header class="ui-modal__header">
                    <div>
                        <h2 :id="`${id}-title`" class="ui-modal__title">{{ title }}</h2>
                        <p v-if="description" class="ui-modal__description">{{ description }}</p>
                    </div>
                    <UiIconButton label="Close" size="sm" data-bs-dismiss="modal">
                        <template #default="{ size: iconSize }"><X :size="iconSize" /></template>
                    </UiIconButton>
                </header>
                <div class="ui-modal__body">
                    <slot />
                </div>
                <footer v-if="$slots.footer" class="ui-modal__footer">
                    <slot name="footer" />
                </footer>
            </div>
        </div>
    </div>
</template>

<script setup>
import { X } from '@lucide/vue';

// Bootstrap's modal JS provides the focus trap, Esc to close, aria-modal and
// focus return; open it with data-bs-toggle="modal" or useModal(id).show().
defineProps({
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    size: { type: String, default: 'md' }, // sm | md | lg
});
</script>

<style scoped lang="scss">
.ui-modal :deep(.modal-content) {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-modal);
    background: var(--color-surface);
    box-shadow: var(--shadow-overlay);
}

.ui-modal__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-4);
    padding: var(--space-6) var(--space-6) 0;
}

.ui-modal__title {
    margin: 0;
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
}

.ui-modal__description {
    margin: var(--space-1) 0 0;
    color: var(--color-text-secondary);
}

.ui-modal__body {
    padding: var(--space-6);
}

.ui-modal__footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
    padding: 0 var(--space-6) var(--space-6);
}
</style>
