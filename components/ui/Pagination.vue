<template>
    <nav v-if="last > 1" class="ui-pagination" :aria-label="label">
        <UiButton
            variant="secondary"
            :to="current > 1 ? pageTo(current - 1) : null"
            :disabled="current <= 1"
            rel="prev"
        >
            <template #icon="{ size }"><ChevronLeft :size="size" /></template>
            <span class="ui-pagination__text">Previous</span>
        </UiButton>

        <ol class="ui-pagination__pages">
            <li v-for="p in pages" :key="p" :class="{ 'is-far': Math.abs(p - current) > 2 }">
                <span v-if="p === current" class="ui-pagination__page is-current" aria-current="page">
                    <span class="visually-hidden">Page </span>{{ p }}
                </span>
                <NuxtLink v-else :to="pageTo(p)" class="ui-pagination__page">
                    <span class="visually-hidden">Page </span>{{ p }}
                </NuxtLink>
            </li>
        </ol>

        <UiButton
            variant="secondary"
            :to="current < last ? pageTo(current + 1) : null"
            :disabled="current >= last"
            rel="next"
        >
            <span class="ui-pagination__text">Next</span>
            <template #icon-end="{ size }"><ChevronRight :size="size" /></template>
        </UiButton>
    </nav>
</template>

<script setup>
import { ChevronLeft, ChevronRight } from '@lucide/vue';

// `to(page)` builds each page URL, so every list keeps its existing routes.
const props = defineProps({
    page: { type: [Number, String], required: true },
    lastPage: { type: [Number, String], required: true },
    to: { type: Function, required: true },
    window: { type: Number, default: 4 }, // pages shown on each side (desktop)
    label: { type: String, default: 'Pagination' },
});

const current = computed(() => Number(props.page) || 1);
const last = computed(() => Number(props.lastPage) || 0);
const pageTo = (p) => props.to(p);

const pages = computed(() => {
    const from = Math.max(1, current.value - props.window);
    const to = Math.min(last.value, current.value + props.window);
    const list = [];
    for (let p = from; p <= to; p++) list.push(p);
    return list;
});
</script>

<style scoped lang="scss">
.ui-pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    margin-top: var(--space-8);
}

.ui-pagination__pages {
    display: flex;
    gap: var(--space-1);
    margin: 0;
    padding: 0;
    list-style: none;
}

.ui-pagination__page {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--control-height);
    height: var(--control-height);
    padding: 0 var(--space-2);
    border-radius: var(--radius-button);
    color: var(--color-text-secondary);
    font-weight: var(--font-weight-medium);
    font-variant-numeric: tabular-nums;
    transition:
        background-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }

    &.is-current {
        background: var(--color-primary);
        color: var(--color-on-primary);
    }
}

// Tablet: two pages on each side. Mobile: current page only, icon buttons.
@media (max-width: 1023.98px) {
    .is-far {
        display: none;
    }
}

@media (max-width: 575.98px) {
    .ui-pagination__pages li:not(:has(.is-current)) {
        display: none;
    }

    .ui-pagination__text {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
    }
}
</style>
