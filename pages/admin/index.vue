<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Overview" />
        <ul class="overview">
            <li v-for="card in cards" :key="card.to" class="overview__card">
                <NuxtLink :to="card.to" class="overview__main">
                    <span class="overview__label"><component :is="card.icon" :size="18" /> {{ card.label }}</span>
                    <span class="overview__total">{{ card.total.toLocaleString('en') }}</span>
                </NuxtLink>
                <ul class="overview__details">
                    <li v-for="detail in card.details" :key="detail.filter">
                        <NuxtLink :to="{ path: card.to, query: { filter: detail.filter } }">
                            <span>{{ detail.label }}</span>
                            <span class="overview__count">{{ detail.count.toLocaleString('en') }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </li>
        </ul>
        <AdminPublish :javs="summary.javs" @published="summary = $event" />
        <AdminReview :javs="summary.javs" @reviewed="summary = $event" />
    </div>
</template>

<script setup>
import { Film, Tags, UserRound } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin', description: 'Administration of Jav4Free.', path: '/admin', index: false });

const summary = await useListFetch('/admin/summary', {});

const cards = computed(() => {
    const { javs, categories, idols } = summary.value;
    return [
        {
            label: 'JAVs', to: '/admin/javs', icon: Film, total: javs.total, details: [
                { label: 'Published', filter: 'published', count: javs.published },
                { label: 'Hidden', filter: 'hidden', count: javs.hidden },
                { label: 'Incomplete', filter: 'incomplete', count: javs.incomplete },
            ],
        },
        {
            label: 'Categories', to: '/admin/categories', icon: Tags, total: categories.total, details: [
                { label: 'Without videos', filter: 'empty', count: categories.withoutVideos },
            ],
        },
        {
            label: 'Idols', to: '/admin/idols', icon: UserRound, total: idols.total, details: [
                { label: 'Without portrait', filter: 'no-poster', count: idols.withoutPoster },
                { label: 'Without videos', filter: 'empty', count: idols.withoutVideos },
            ],
        },
    ];
});
</script>

<style scoped lang="scss">
.overview {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    list-style: none;
}

.overview__card {
    overflow: hidden;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.overview__main {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    padding: var(--space-5) var(--space-5) var(--space-4);
    color: var(--color-text);

    &:hover {
        background: var(--color-surface-hover);
        color: var(--color-text);
    }
}

.overview__label {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    color: var(--color-text-secondary);
    font-weight: var(--font-weight-medium);
}

.overview__total {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--line-height-tight);
}

.overview__details {
    margin: 0;
    padding: var(--space-2);
    border-top: 1px solid var(--color-border);
    list-style: none;

    a {
        display: flex;
        justify-content: space-between;
        padding: var(--space-2) var(--space-3);
        border-radius: var(--radius-button);
        color: var(--color-text-secondary);

        &:hover {
            background: var(--color-surface-elevated);
            color: var(--color-text);
        }
    }
}

.overview__count {
    color: var(--color-text);
    font-variant-numeric: tabular-nums;
}
</style>
