<template>
    <header class="ui-section-header">
        <div class="ui-section-header__titles">
            <component :is="`h${level}`" :id="id" class="ui-section-header__title">{{ title }}</component>
            <p v-if="subtitle" class="ui-section-header__subtitle">{{ subtitle }}</p>
        </div>
        <div v-if="$slots.actions || to" class="ui-section-header__actions">
            <slot name="actions" />
            <UiButton v-if="to" :to="to" variant="ghost" size="sm">
                {{ linkLabel }}
                <template #icon-end="{ size }"><ChevronRight :size="size" /></template>
            </UiButton>
        </div>
    </header>
</template>

<script setup>
import { ChevronRight } from '@lucide/vue';

defineProps({
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    level: { type: Number, default: 2 },
    id: { type: String, default: undefined },
    to: { type: [String, Object], default: null },
    linkLabel: { type: String, default: 'View all' },
});
</script>

<style scoped lang="scss">
.ui-section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    margin-bottom: var(--space-4);
}

.ui-section-header__titles {
    min-width: 0;
}

.ui-section-header__title {
    margin: 0;
    color: var(--color-text);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
}

h1.ui-section-header__title {
    font-size: var(--font-size-2xl);
}

.ui-section-header__subtitle {
    margin: var(--space-1) 0 0;
    color: var(--color-text-secondary);
}

.ui-section-header__actions {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--space-2);
}
</style>
