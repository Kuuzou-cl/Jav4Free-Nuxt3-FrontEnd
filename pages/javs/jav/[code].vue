<template>
    <div class="page watch-page">
        <BunnyPlayer class="player" :src="javData.video" :title="'Video player: ' + javData.code" :poster="posterSrc" />

        <CardJavFull v-bind:data="javData" />

        <section v-if="relatedJavs.length" class="page-section watch-page__more" aria-labelledby="more-videos">
            <UiSectionHeader id="more-videos" title="Related videos" :to="javsPath()" link-label="View all" />
            <VideoGrid :items="relatedJavs" :eager-count="0" :heading-level="3" />
        </section>
    </div>
</template>

<script setup>
const route = useRoute();
let code = route.params.code;

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

if (!code || code.trim().length === 0) {
    throw invalidParamsError();
}

const { data: getJav, error } = await useFetch(api + '/javs/getjavbycode?code=' + encodeURIComponent(code));
// Same idols first, then the most similar categories. Without them the video still plays.
const { data: getRelated } = await useFetch(api + '/javs/getrelated?limit=' + 8 + '&code=' + encodeURIComponent(code));

if (error.value) {
    throw loadFailedError();
}

// An unknown code comes back as `Response: []` (no code).
if (!getJav.value?.Response?.code) {
    throw deadEndError();
}

let javData = getJav.value.Response;
const relatedJavs = getRelated.value?.Response ?? [];

// Poster behind the "not available" message; synthetic in placeholder-media mode.
const posterSrc = usePlaceholderMedia()
    ? placeholderImage(javData.code, { width: 1280, height: 720, label: javData.code })
    : javData.poster || '';

//Set Meta
useHead({
    title: [javData.code, "Jav4Free", javData.title].filter(Boolean).join(" | "),
    meta: [
        {
            name: 'description', content: "Jav4Free, watch " +
                [javData.code, javData.title].filter(Boolean).join(" , ") +
                " , Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})

useHistory().add(javData.id);

</script>

<style scoped lang="scss">
.watch-page {
    max-width: 1280px;
}

/* Video-first: on phones the player spans the full width, flush with the navbar. */
.player {
    @media (max-width: 575.98px) {
        margin: calc(var(--space-6) * -1) calc(var(--content-padding) * -1) 0;
        border-radius: 0;
    }
}

.watch-page__more {
    margin-top: var(--space-8);
}
</style>
