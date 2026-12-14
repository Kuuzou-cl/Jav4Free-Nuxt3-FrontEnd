<template>
    <ul v-if="items?.length" class="media-grid">
        <li v-for="(jav, index) in items" :key="jav.id">
            <CardScene :data="jav" :eager="index < eagerCount" />
        </li>
    </ul>
    <UiEmptyState v-else :title="emptyTitle" :description="emptyDescription">
        <template v-if="$slots.icon" #icon="{ size }"><slot name="icon" :size="size" /></template>
        <slot name="empty-action" />
    </UiEmptyState>
</template>

<script setup>
// Grid of video cards with its empty state, shared by every video list.
defineProps({
    items: { type: Array, default: () => [] },
    eagerCount: { type: Number, default: 4 },
    emptyTitle: { type: String, default: 'No videos yet' },
    emptyDescription: { type: String, default: 'Check back soon: new videos are added every day.' },
});
</script>
