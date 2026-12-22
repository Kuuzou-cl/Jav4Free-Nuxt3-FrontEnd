<template>
    <div class="bunny-player">
        <VideoIntro v-if="canPlay && intro === 'on'" :key="src" :poster="poster" @done="intro = 'done'" />
        <iframe
            v-else-if="canPlay"
            class="bunny-player__frame"
            :src="frameUrl"
            :title="title"
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
        />
        <template v-else>
            <img v-if="poster" class="bunny-player__poster" :src="poster" alt="">
            <p v-if="!placeholderMode && !embedUrl" class="bunny-player__message" role="status">
                <VideoOff :size="24" aria-hidden="true" />
                This video is not available right now.
            </p>
        </template>
    </div>
</template>

<script setup>
import { VideoOff } from '@lucide/vue';

// 16:9 box with Bunny Stream's player (controls, quality, fullscreen and ads
// are configured in the Bunny library). In placeholder-media mode no video
// loads: only the synthetic poster is shown.
const props = defineProps({
    src: { type: String, default: '' },     // value of the `video` column
    title: { type: String, required: true }, // accessible name of the iframe
    poster: { type: String, default: '' },  // shown when there is no playable video
});

const placeholderMode = usePlaceholderMedia();
const ageGate = useAgeGate(); // the player loads once the age notice is accepted
const embedUrl = computed(() => (placeholderMode ? null : bunnyEmbedUrl(props.src)));
const canPlay = computed(() => Boolean(embedUrl.value) && !ageGate.required.value);

// With an ad blocker Bunny's player cannot show its ad: VideoIntro shows it before the player.
const intro = ref('off'); // off | on | done
// The visitor already pressed play to see the ad.
const frameUrl = computed(() => {
    if (intro.value !== 'done') return embedUrl.value;
    const url = new URL(embedUrl.value);
    url.searchParams.set('autoplay', 'true');
    return url.toString();
});

onMounted(() => {
    watch([canPlay, () => props.src], async ([can]) => {
        intro.value = 'off';
        if (can && !ageGate.crawler.value && await usePlayerZoneBlocked()) intro.value = 'on';
    }, { immediate: true });
});
</script>

<style scoped lang="scss">
.bunny-player {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius-card);
    background: #000;
    aspect-ratio: var(--player-ratio);
}

.bunny-player__frame,
.bunny-player__poster {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
}

.bunny-player__poster {
    object-fit: cover;
    opacity: 0.4;
}

.bunny-player__message {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    margin: 0;
    padding: var(--space-4);
    color: var(--color-text);
    font-weight: var(--font-weight-medium);
    text-align: center;
}
</style>
