<template>
    <article
        class="video-card"
        @mouseenter="previewing = true"
        @mouseleave="previewing = false"
        @focusin="previewing = true"
        @focusout="previewing = false"
    >
        <NuxtLink :to="'/javs/jav/' + data.code + '?' + data.title" class="video-card__link">
            <MediaThumb
                :src="data.static"
                :preview-src="data.preview"
                :preview-active="previewing"
                :alt="''"
                :label="data.code"
                :eager="eager"
            >
                <span class="video-card__code">{{ data.code }}</span>
            </MediaThumb>
            <component :is="`h${headingLevel}`" class="video-card__title">
                <span class="visually-hidden">{{ data.code }}: </span>{{ data.title }}
            </component>
        </NuxtLink>
        <p v-if="idolName" class="video-card__meta">{{ idolName }}</p>
    </article>
</template>

<script setup>
// Video card: 16:9 thumbnail with hover/focus preview, code badge and title.
const props = defineProps({
    data: { type: Object, required: true },
    eager: { type: Boolean, default: false }, // first row: load immediately (LCP)
    headingLevel: { type: Number, default: 3 }, // keeps the page outline without skipped levels
});

const previewing = ref(false);
const idolName = computed(() => props.data.idols?.[0]?.name ?? '');
</script>

<style scoped lang="scss">
.video-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    min-width: 0;
}

.video-card__link {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    border-radius: var(--radius-card);
    color: var(--color-text);

    &:hover {
        color: var(--color-text);
    }

    &:hover .video-card__title {
        color: var(--color-primary-light);
    }

    :deep(.media-thumb) {
        transition: transform var(--duration-base) var(--ease);
    }

    &:hover :deep(.media-thumb) {
        transform: translateY(-2px);
    }
}

.video-card__code {
    display: inline-block;
    padding: 2px var(--space-2);
    border-radius: var(--radius-sm);
    background: var(--color-overlay);
    color: var(--color-text);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.03em;
}

.video-card__title {
    display: -webkit-box;
    margin: 0;
    overflow: hidden;
    color: var(--color-text);
    font-size: var(--font-size-base);
    font-weight: var(--font-weight-medium);
    line-height: var(--line-height-tight);
    transition: color var(--duration-fast) var(--ease);
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
}

.video-card__meta {
    margin: 0;
    overflow: hidden;
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
