<template>
    <video
        ref="video"
        class="preview-clip"
        :class="{ 'preview-clip--playing': playing }"
        :src="src"
        muted
        loop
        playsinline
        disablepictureinpicture
        tabindex="-1"
        aria-hidden="true"
        @playing="playing = true"
        @error="playing = false"
    />
</template>

<script setup>
// Silent clip over a cover (see MediaThumb). It stays invisible until it plays, so a slow or
// missing file leaves the cover as it was.
defineProps({
    src: { type: String, required: true },
});

const video = ref(null);
const playing = ref(false);

onMounted(() => {
    video.value.muted = true; // browsers only autoplay silent videos
    video.value.play().catch(() => {});
});

// Taking the element out does not stop its download by itself.
onBeforeUnmount(() => {
    video.value?.pause();
    video.value?.removeAttribute('src');
    video.value?.load();
});
</script>

<style scoped lang="scss">
.preview-clip {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: #000;
    object-fit: contain;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--duration-base) var(--ease);
}

.preview-clip--playing {
    opacity: 1;
}
</style>
