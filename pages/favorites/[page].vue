<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Favorites" subtitle="Videos you saved, newest release first." />

        <UiEmptyState
            v-if="!isLoggedIn"
            title="Log in to see your favorites"
            description="Save videos with the heart button and find them here on any device."
        >
            <template #icon="{ size }"><Heart :size="size" /></template>
            <UiButton variant="primary" data-bs-toggle="modal" data-bs-target="#login-modal">Log in</UiButton>
        </UiEmptyState>

        <template v-else>
            <VideoGrid
                :items="javbypage.Javs"
                empty-title="No favorites yet"
                empty-description="Tap “Add to favorites” on any video to save it here."
            >
                <template #icon="{ size }"><Heart :size="size" /></template>
                <template #empty-action>
                    <UiButton to="/javs/1/Latest J4F Added" variant="primary">Browse videos</UiButton>
                </template>
            </VideoGrid>

            <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/favorites/' + p" />
        </template>
    </div>
</template>

<script setup>
import { Heart } from '@lucide/vue';

const route = useRoute();

let page = route.params.page;

if (isNaN(page)) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

const { isLoggedIn } = await useAuthUser();

// Without a session there is nothing to request: show the log-in state.
let javbypage = { Javs: [], lastPage: 0 };

if (isLoggedIn.value) {
    const cookieToken = useCookie('token');
    const cookieBearer = 'Bearer ' + cookieToken.value;
    const myHeaders = new Headers();
    myHeaders.append("authorization", cookieBearer);

    const { data: getJavs, error } = await useFetch(api + '/javs/getfavoritebypage', {
        method: 'POST',
        headers: myHeaders,
        body: {
            param: 'release_date',
            order: 'desc',
            page: page
        }
    })

    if (error.value) {
        throw loadFailedError();
    }

    if (getJavs.value.Response == null) {
        throw deadEndError();
    }

    javbypage = getJavs.value.Response;
}

useHead({
    title: "Recently Videos | Jav4Free | Japanese Adult Videos for Free",
    meta: [
        {
            name: 'description', content: "Jav4Free, Uploads every day, free streaming videos, Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>
