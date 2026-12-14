<template>
    <div>
        <h1 class="admin-title">Dashboard</h1>

        <section v-for="group in shortcuts" :key="group.title" class="dashboard-group" :aria-labelledby="group.id">
            <h2 :id="group.id" class="dashboard-group__title">{{ group.title }}</h2>
            <ul class="dashboard-grid">
                <li v-for="item in group.items" :key="item.to">
                    <NuxtLink :to="item.to" class="dashboard-tile">
                        <span class="dashboard-tile__icon"><component :is="item.icon" :size="20" /></span>
                        <span>
                            <span class="dashboard-tile__label">{{ item.label }}</span>
                            <span class="dashboard-tile__hint">{{ item.hint }}</span>
                        </span>
                    </NuxtLink>
                </li>
            </ul>
        </section>
    </div>
</template>

<script setup>
import { Film, ImagePlus, SquarePlus, Tags, UserRound } from '@lucide/vue';

definePageMeta({
    middleware: [
        'auth'
    ],
    layout: "admin"
});

const shortcuts = [
    {
        id: 'dash-create',
        title: 'Create',
        items: [
            { label: 'New JAV', hint: 'Add a video with its categories and idols', to: '/dashboard/javs/new', icon: SquarePlus },
            { label: 'New idol', hint: 'Add an idol and her picture', to: '/dashboard/idols/new', icon: SquarePlus },
            { label: 'New category', hint: 'Add a category', to: '/dashboard/categories/new', icon: SquarePlus },
            { label: 'Upload image', hint: 'Upload an image to Cloudflare', to: '/dashboard/cloudflare-images/new', icon: ImagePlus },
        ],
    },
    {
        id: 'dash-manage',
        title: 'Manage',
        items: [
            { label: 'JAVs', hint: 'Edit published and hidden videos', to: '/dashboard/javs/1', icon: Film },
            { label: 'Idols', hint: 'Edit idols', to: '/dashboard/idols/1', icon: UserRound },
            { label: 'Categories', hint: 'Edit categories', to: '/dashboard/categories', icon: Tags },
        ],
    },
];
</script>

<style scoped lang="scss">
.dashboard-group + .dashboard-group {
    margin-top: var(--space-8);
}

.dashboard-group__title {
    margin: 0 0 var(--space-3);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    list-style: none;
}

.dashboard-tile {
    display: flex;
    align-items: flex-start;
    gap: var(--space-3);
    height: 100%;
    padding: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
    color: var(--color-text);
    transition:
        background-color var(--duration-fast) var(--ease),
        border-color var(--duration-fast) var(--ease);

    &:hover {
        border-color: var(--color-border-strong);
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }
}

.dashboard-tile__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: var(--radius-button);
    background: var(--color-primary-subtle);
    color: var(--color-primary-light);
}

.dashboard-tile__label {
    display: block;
    font-weight: var(--font-weight-semibold);
}

.dashboard-tile__hint {
    display: block;
    margin-top: var(--space-1);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
}
</style>
