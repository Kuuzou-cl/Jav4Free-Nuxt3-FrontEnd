<template>
    <component
        :is="to ? NuxtLink : 'button'"
        v-bind="to ? { to } : { type: 'button' }"
        class="ui-icon-btn"
        :class="[`ui-icon-btn--${variant}`, `ui-icon-btn--${size}`, { 'is-active': pressed }]"
        :aria-label="label"
        :title="label"
        :aria-pressed="pressed === null ? undefined : String(pressed)"
    >
        <slot :size="size === 'sm' ? 16 : 20" />
    </component>
</template>

<script setup>
// Icon-only control: `label` is required because it is the accessible name.
defineProps({
    label: { type: String, required: true },
    variant: { type: String, default: 'ghost' }, // ghost | secondary | overlay
    size: { type: String, default: 'md' },       // sm (32px) | md (40px)
    to: { type: [String, Object], default: null },
    pressed: { type: Boolean, default: null },   // toggle buttons (sets aria-pressed)
});

const NuxtLink = resolveComponent('NuxtLink');
</script>

<style scoped lang="scss">
.ui-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--control-height);
    height: var(--control-height);
    padding: 0;
    border: 1px solid transparent;
    border-radius: var(--radius-button);
    background: transparent;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition:
        background-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }

    &.is-active {
        color: var(--color-primary-light);
    }
}

// Not `disabled`, which would drop the keyboard focus (carousel arrows at the end).
.ui-icon-btn[aria-disabled='true'] {
    color: var(--color-text-disabled);
    cursor: default;
}

.ui-icon-btn--sm {
    width: var(--control-height-sm);
    height: var(--control-height-sm);
}

.ui-icon-btn--secondary {
    border-color: var(--color-border);
    background: var(--color-surface-elevated);
    color: var(--color-text);

    &:hover {
        background: var(--color-surface-elevated-hover);
    }
}

.ui-icon-btn--overlay {
    background: var(--color-overlay);
    color: var(--color-text);

    &:hover {
        background: var(--color-scrim);
    }
}
</style>
