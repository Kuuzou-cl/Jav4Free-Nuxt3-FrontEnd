<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Weekly top" subtitle="The most watched videos this week." />

        <VideoGrid
            :items="javbypage.Javs"
            empty-title="No views this week yet"
            empty-description="The ranking fills up as videos are watched. Browse the latest videos meanwhile."
        >
            <template #icon="{ size }"><Flame :size="size" /></template>
            <template #empty-action>
                <UiButton to="/javs/1/Latest J4F Added" variant="primary">Browse videos</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/weekly-top/' + p" />
    </div>
</template>

<script setup>
import { Flame } from '@lucide/vue';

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

const { data: getJavs, error } = await useFetch(api + '/javs/getjavbyviews?page=' + page);

if (error.value) {
    throw loadFailedError();
}

if (getJavs.value.Response == null) {
    throw deadEndError();
}

const javbypage = getJavs.value.Response;

useHead({
    title: "Recently Videos | Jav4Free | Japanese Adult Videos for Free",
    meta: [
        {
            name: 'description', content: "Jav4Free, Uploads every day, free streaming videos, Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>
