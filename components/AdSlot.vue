<template>
    <aside class="reserved-zone" aria-label="Advertisement">
        <span class="reserved-zone__label" aria-hidden="true">Ad</span>
        <div ref="frame" class="reserved-zone__frame" :style="{ width: `${width}px`, height: `${height}px` }">
            <a v-if="canLoad && own" :href="own.href" target="_blank" rel="nofollow sponsored noopener">
                <img :src="own.image" :width="width" :height="height" alt="Advertisement" @error="own = null">
            </a>
            <iframe
                v-else-if="canLoad && !blocked"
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

const canLoad = computed(() => mediaMatches.value && !placeholderMode && !ageGate.required.value && !ageGate.crawler.value);

// With an ad blocker the iframe stays empty, so the ad is asked to this site's own server
// (server/routes/spot). Like the lazy iframe, only when it is about to be seen: ExoClick
// counts a view for each ad it gives.
const frame = ref(null);
const blocked = ref(false);
const own = ref(null);
let observer;
onMounted(() => {
    const stop = watch(canLoad, async (can) => {
        if (!can) return;
        nextTick(() => stop());
        blocked.value = await useZoneBlocked();
        if (!blocked.value || !frame.value) return;
        observer = new IntersectionObserver(async (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer.disconnect();
            own.value = await $fetch(`/spot/${props.zone}`).catch(() => null) ?? null;
        }, { rootMargin: '200px' });
        observer.observe(frame.value);
    }, { immediate: true });
});
onBeforeUnmount(() => observer?.disconnect());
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

.reserved-zone__frame img {
    display: block;
    max-width: 100%;
    object-fit: contain;
}

.reserved-zone__frame iframe {
    display: block;
    // The ads have no dark theme: inside a dark page the browser would paint white whatever
    // they leave empty. With their own scheme that part is transparent.
    color-scheme: light;
}
</style>
