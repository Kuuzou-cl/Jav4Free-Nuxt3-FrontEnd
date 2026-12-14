<template>
    <NuxtLink :to="'/av-idol/' + data.name + '/1'" class="idol-card">
        <MediaThumb :src="data.poster" alt="" ratio="portrait" :label="initials" />
        <span class="idol-card__name">{{ data.name }}</span>
        <span v-if="data.quantity != null" class="idol-card__count">
            {{ data.quantity }} {{ data.quantity == 1 ? 'video' : 'videos' }}
        </span>
    </NuxtLink>
</template>

<script setup>
// Idol card: 3:4 portrait, name and number of videos.
const props = defineProps({
    data: { type: Object, required: true },
});

const initials = computed(() => (props.data.name || '')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase());
</script>

<style scoped lang="scss">
.idol-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
    border-radius: var(--radius-card);
    color: var(--color-text);

    :deep(.media-thumb) {
        margin-bottom: var(--space-2);
        transition: transform var(--duration-base) var(--ease);
    }

    &:hover {
        color: var(--color-text);

        :deep(.media-thumb) {
            transform: translateY(-2px);
        }

        .idol-card__name {
            color: var(--color-primary-light);
        }
    }
}

.idol-card__name {
    overflow: hidden;
    font-weight: var(--font-weight-medium);
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color var(--duration-fast) var(--ease);
}

.idol-card__count {
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
}
</style>
