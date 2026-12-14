<template>
    <div class="page watch-page">
        <div class="player">
            <video class="video-jav-player" id="jav_player" :poster="posterSrc">
                <source v-if="!placeholderMode" :src="javData.video" type='video/mp4' />
            </video>
        </div>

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

// Placeholder-media mode (development): synthetic poster, no video or timeline thumbnails.
const placeholderMode = usePlaceholderMedia();
const posterSrc = placeholderMode
    ? placeholderImage(javData.code, { width: 1280, height: 720, label: javData.code })
    : javData.static || undefined;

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

//Mount Video Player
onMounted(() => {
    var player = fluidPlayer('jav_player', {
        layoutControls: {
            layout: "default",
            fillToContainer: false,
            preload: true,
            posterImage: posterSrc,
            timelinePreview: {
                file: placeholderMode ? '' : javData.vtt,
                type: "VTT",
            },
            allowTheatre: false,
            contextMenu: {
                controls: false
            }
        },
        vastOptions: {
            adList: [
                {
                    "roll": "preRoll",
                    "vastTag": "https://s.magsrv.com/splash.php?idzone=5243940"
                },
            ]
        },
        onBeforeXMLHttpRequest: (request) => {
            request.withCredentials = false;
        },
    });
});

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

/* Video-first: the player keeps its 16:9 box before Fluid Player mounts. */
.player {
    overflow: hidden;
    border-radius: var(--radius-card);
    background: #000;
    aspect-ratio: var(--thumb-ratio);

    @media (max-width: 575.98px) {
        margin: calc(var(--space-6) * -1) calc(var(--content-padding) * -1) 0;
        border-radius: 0;
    }

    :deep(.fluid_video_wrapper),
    :deep(video) {
        width: 100% !important;
        height: 100% !important;
    }
}

.watch-page__more {
    margin-top: var(--space-8);
}
</style>
