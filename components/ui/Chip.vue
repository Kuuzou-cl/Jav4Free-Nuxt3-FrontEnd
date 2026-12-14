<template>
    <component
        :is="to ? NuxtLink : 'span'"
        v-bind="to ? { to } : {}"
        class="ui-chip"
        :class="[`ui-chip--${variant}`, `ui-chip--${size}`, { 'is-active': active, 'is-link': to }]"
        :aria-current="active && to ? 'page' : undefined"
    >
        <slot name="icon" :size="size === 'sm' ? 12 : 14" />
        <slot />
    </component>
</template>

<script setup>
// Categories, idols and other tags. A link when `to` is set.
defineProps({
    to: { type: [String, Object], default: null },
    variant: { type: String, default: 'neutral' }, // neutral | accent
    size: { type: String, default: 'md' },         // sm | md
    active: { type: Boolean, default: false },
});

const NuxtLink = resolveComponent('NuxtLink');
</script>

<style scoped lang="scss">
.ui-chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    max-width: 100%;
    height: 32px;
    padding: 0 var(--space-3);
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-pill);
    background: var(--color-surface);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    white-space: nowrap;
    text-overflow: ellipsis;
    transition:
        background-color var(--duration-fast) var(--ease),
        border-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);
}

.ui-chip--sm {
    height: 24px;
    padding: 0 var(--space-2);
    font-size: var(--font-size-xs);
}

.ui-chip--accent {
    color: var(--color-primary-light);
}

.ui-chip.is-link:hover {
    border-color: var(--color-border-strong);
    background: var(--color-surface-elevated);
    color: var(--color-text);
}

.ui-chip.is-active {
    border-color: transparent;
    background: var(--color-primary-subtle);
    color: var(--color-primary-light);
}
</style>
