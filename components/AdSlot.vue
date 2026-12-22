<template>
    <aside class="reserved-zone" aria-label="Advertisement">
        <span class="reserved-zone__label" aria-hidden="true">Ad</span>
        <div class="reserved-zone__frame" :style="{ width: `${width}px`, height: `${height}px` }">
            <iframe
                v-if="mediaMatches && !placeholderMode && !ageGate.required.value && !ageGate.crawler.value"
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
// The CSS classes avoid names like `ad-slot`: ad blockers hide those (EasyList), which
// removed the reserved box and the spacing around it. The ad itself can still be blocked.
const placeholderMode = usePlaceholderMedia();
const ageGate = useAgeGate(); // nothing from the ad network before the age notice is accepted, nor for crawlers
const props = defineProps({
    zone: { type: [String, Number], required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    // Media query: the ad loads only while it matches. Hiding the zone with CSS is not enough,
    // because browsers may still load the hidden iframe and count a view nobody saw.
    media: { type: String, default: '' },
});

const mediaMatches = ref(!props.media); // the server does not know the width of the window
let mediaQuery;
const updateMedia = () => { mediaMatches.value = mediaQuery.matches; };
onMounted(() => {
    if (!props.media) return;
    mediaQuery = window.matchMedia(props.media);
    updateMedia();
    mediaQuery.addEventListener('change', updateMedia);
});
onBeforeUnmount(() => mediaQuery?.removeEventListener('change', updateMedia));
</script>

<style scoped lang="scss">
.reserved-zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-1);
    margin: var(--space-8) 0;
}

.reserved-zone__label {
    color: var(--color-text-disabled);
    font-size: var(--font-size-xs);
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.reserved-zone__frame {
    max-width: 100%;
    overflow: hidden;
    border-radius: var(--radius-sm);
    background: var(--color-surface);
}

.reserved-zone__frame iframe {
    display: block;
    // The ads have no dark theme: inside a dark page the browser would paint white whatever
    // they leave empty. With their own scheme that part is transparent.
    color-scheme: light;
}
</style>
