<template>
    <div class="ui-state" :class="`ui-state--${tone}`" :role="tone === 'error' ? 'alert' : undefined">
        <div class="ui-state__icon" aria-hidden="true">
            <slot name="icon" :size="24">
                <TriangleAlert v-if="tone === 'error'" :size="24" />
                <Inbox v-else :size="24" />
            </slot>
        </div>
        <component :is="`h${level}`" class="ui-state__title">{{ title }}</component>
        <p v-if="description" class="ui-state__description">{{ description }}</p>
        <div v-if="$slots.default" class="ui-state__actions">
            <slot />
        </div>
    </div>
</template>

<script setup>
import { Inbox, TriangleAlert } from '@lucide/vue';

// Empty and error states share one layout; `tone` changes the icon and the role.
defineProps({
    title: { type: String, required: true },
    description: { type: String, default: '' },
    tone: { type: String, default: 'neutral' }, // neutral | error
    level: { type: Number, default: 2 },
});
</script>

<style scoped lang="scss">
.ui-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-12) var(--space-6);
    border: 1px dashed var(--color-border);
    border-radius: var(--radius-card);
    text-align: center;
}

.ui-state__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-bottom: var(--space-2);
    border-radius: var(--radius-pill);
    background: var(--color-surface-elevated);
    color: var(--color-text-secondary);
}

.ui-state--error .ui-state__icon {
    background: var(--color-error-subtle);
    color: var(--color-error-hover);
}

.ui-state__title {
    margin: 0;
    color: var(--color-text);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
}

.ui-state__description {
    max-width: 44ch;
    margin: 0;
    color: var(--color-text-secondary);
}

.ui-state__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-2);
    margin-top: var(--space-4);
}
</style>
