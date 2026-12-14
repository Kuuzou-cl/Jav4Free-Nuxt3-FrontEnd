<template>
    <div class="page watch-page">
        <BunnyPlayer class="player" :src="javData.video" :title="'Video player: ' + javData.code" :poster="posterSrc" />

        <CardJavFull v-bind:data="javData" />

        <section class="page-section watch-page__more" aria-labelledby="more-videos">
            <UiSectionHeader id="more-videos" title="More videos" to="/javs/1/Latest J4F Added" link-label="View all" />
            <VideoGrid :items="randomJavData" :eager-count="0" :heading-level="3" />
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

const { data: getJav, error } = await useFetch(api + '/javs/getjavbycode?code=' + code);
const { data: getrandomJavs } = await useFetch(api + '/javs/getrandom?limit=' + 8);

if (error.value) {
    throw loadFailedError();
}

// An unknown code comes back as `Response: []` (no code).
if (!getJav.value?.Response?.code || !getrandomJavs.value?.Response) {
    console.log('NULL Jav');
    throw deadEndError();
}

let javData = getJav.value.Response;
let randomJavData = getrandomJavs.value.Response;

// Poster behind the "not available" message; synthetic in placeholder-media mode.
const posterSrc = usePlaceholderMedia()
    ? placeholderImage(javData.code, { width: 1280, height: 720, label: javData.code })
    : javData.static || '';

//Set Meta
useHead({
    title: javData.code + " | Jav4Free | " + javData.title,
    meta: [
        {
            name: 'description', content: "Jav4Free, watch " +
                javData.code +
                " , " +
                javData.title +
                " , Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})

//Cookie history
let historyCookie = useCookie('history')
let tempCookie = parseHistoryCookie(historyCookie.value);
for (let index = 0; index < tempCookie.length; index++) {
    if (tempCookie[index] == javData.id) {
        tempCookie.splice(index,1);
    }
}
tempCookie.push(javData.id);
historyCookie.value = JSON.stringify(tempCookie);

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
