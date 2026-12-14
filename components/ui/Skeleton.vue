<template>
    <div class="ui-skeleton-group" :class="`ui-skeleton-group--${variant}`" role="status" aria-live="polite">
        <span class="visually-hidden">{{ label }}</span>
        <div v-for="n in count" :key="n" class="ui-skeleton-item" aria-hidden="true">
            <template v-if="variant === 'video'">
                <div class="ui-skeleton ui-skeleton--thumb" />
                <div class="ui-skeleton ui-skeleton--line" style="width: 40%" />
                <div class="ui-skeleton ui-skeleton--line" style="width: 85%" />
            </template>
            <template v-else-if="variant === 'idol'">
                <div class="ui-skeleton ui-skeleton--portrait" />
                <div class="ui-skeleton ui-skeleton--line" style="width: 60%" />
            </template>
            <div v-else class="ui-skeleton ui-skeleton--line" :style="{ width: `${70 + ((n * 13) % 30)}%` }" />
        </div>
    </div>
</template>

<script setup>
// Loading placeholder shaped like the content it stands in for.
defineProps({
    variant: { type: String, default: 'video' }, // video | idol | text
    count: { type: Number, default: 8 },
    label: { type: String, default: 'Loading…' },
});
</script>

<style scoped lang="scss">
.ui-skeleton-group--video {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: var(--grid-gap);
}

.ui-skeleton-group--idol {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--grid-gap);
}

.ui-skeleton-group--text {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
}

.ui-skeleton-item {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
}

.ui-skeleton {
    border-radius: var(--radius-sm);
    background: var(--color-surface-elevated);
    animation: ui-skeleton-pulse 1.6s ease-in-out infinite;
}

.ui-skeleton--thumb {
    aspect-ratio: var(--thumb-ratio);
    margin-bottom: var(--space-1);
    border-radius: var(--radius-card);
}

.ui-skeleton--portrait {
    aspect-ratio: 3 / 4;
    border-radius: var(--radius-card);
}

.ui-skeleton--line {
    height: 12px;
}

@keyframes ui-skeleton-pulse {
    50% {
        opacity: 0.5;
    }
}
</style>
