<template>
    <aside class="ad-slot" aria-label="Advertisement">
        <span class="ad-slot__label" aria-hidden="true">Ad</span>
        <div class="ad-slot__frame" :style="{ width: `${width}px`, height: `${height}px` }">
            <iframe
                v-if="!placeholderMode"
                :src="`//a.magsrv.com/iframe.php?idzone=${zone}&size=${width}x${height}`"
                :width="width"
                :height="height"
                title="Advertisement"
                loading="lazy"
                scrolling="no"
                marginwidth="0"
                marginheight="0"
                frameborder="0"
            />
        </div>
    </aside>
</template>

<script setup>
// Existing ad zones, with their space reserved so the page does not jump.
// In placeholder-media mode only the empty reserved box is shown.
const placeholderMode = usePlaceholderMedia();
defineProps({
    zone: { type: [String, Number], required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
});
</script>

<style scoped lang="scss">
.ad-slot {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
    margin: var(--space-8) 0;
}

.ad-slot__label {
    color: var(--color-text-disabled);
    font-size: var(--font-size-xs);
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.ad-slot__frame {
    max-width: 100%;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--color-surface);
}

.ad-slot__frame iframe {
    display: block;
}
</style>
