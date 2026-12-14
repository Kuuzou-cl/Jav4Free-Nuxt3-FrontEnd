<template>
    <div class="media-thumb" :class="[`media-thumb--${ratio}`, { 'is-previewing': previewReady }]">
        <img
            ref="img"
            class="media-thumb__img"
            :src="imageSrc"
            :alt="alt"
            :loading="eager ? 'eager' : 'lazy'"
            :fetchpriority="eager ? 'high' : undefined"
            decoding="async"
            @error="failed = true"
        >
        <video
            v-if="showPreview"
            class="media-thumb__video"
            :src="previewSrc"
            muted
            loop
            autoplay
            playsinline
            preload="none"
            aria-hidden="true"
            tabindex="-1"
            @playing="previewReady = true"
        />
        <div v-if="$slots.default" class="media-thumb__overlay">
            <slot />
        </div>
    </div>
</template>

<script setup>
// 16:9 (or 3:4) image with a lazy hover preview. The parent card controls
// `previewActive` (hover or keyboard focus). The <video> only exists while the
// preview is active, so nothing is downloaded until someone asks for it.
const props = defineProps({
    src: { type: String, default: '' },
    alt: { type: String, default: '' },
    previewSrc: { type: String, default: '' },
    previewActive: { type: Boolean, default: false },
    ratio: { type: String, default: 'video' }, // video (16:9) | portrait (3:4)
    label: { type: String, default: '' },      // text drawn on the fallback image
    eager: { type: Boolean, default: false },
});

const placeholderMode = usePlaceholderMedia();
const failed = ref(false);
const previewReady = ref(false);
const reducedMotion = ref(false);

const img = ref(null);

onMounted(() => {
    reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A server-rendered <img> can fail before hydration, when @error is not yet bound.
    if (img.value?.complete && img.value.naturalWidth === 0) failed.value = true;
});

watch(() => props.src, () => { failed.value = false; });

const imageSrc = computed(() => {
    if (props.src && !failed.value && !placeholderMode) return props.src;
    const [width, height] = props.ratio === 'portrait' ? [300, 400] : [640, 360];
    return placeholderImage(props.label || props.alt, { width, height, label: props.label });
});

const showPreview = computed(() => props.previewActive && !!props.previewSrc && !reducedMotion.value && !placeholderMode);

watch(showPreview, (active) => {
    if (!active) previewReady.value = false;
});
</script>

<style scoped lang="scss">
.media-thumb {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius-card);
    background: var(--color-surface-elevated);
    aspect-ratio: var(--thumb-ratio);
}

.media-thumb--portrait {
    aspect-ratio: 3 / 4;
}

.media-thumb__img,
.media-thumb__video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.media-thumb__video {
    opacity: 0;
    transition: opacity var(--duration-base) var(--ease);
}

.is-previewing .media-thumb__video {
    opacity: 1;
}

.media-thumb__overlay {
    position: absolute;
    inset: 0;
    padding: var(--space-2);
    pointer-events: none;
}
</style>
