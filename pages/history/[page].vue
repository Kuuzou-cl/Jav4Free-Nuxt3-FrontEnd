<template>
    <div class="page">
        <UiSectionHeader :level="1" title="History" subtitle="Videos you watched on this device, most recent first." />

        <VideoGrid
            :items="javbypage.Javs"
            empty-title="No history yet"
            empty-description="Videos you watch appear here. History is stored only on this device."
        >
            <template #icon="{ size }"><ClockArrowLeft :size="size" /></template>
            <template #empty-action>
                <UiButton to="/javs/1/Latest J4F Added" variant="primary">Browse videos</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/history/' + p" />
    </div>
</template>

<script setup>
import { ClockArrowLeft } from '@lucide/vue';

const route = useRoute();
let historyCookie = useCookie('history')

let page = route.params.page;

if (isNaN(page)) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

// No history cookie yet: show the empty state instead of an error page.
let javbypage = { Javs: [], lastPage: 0 };
const historyIds = parseHistoryCookie(historyCookie.value);

if (historyIds.length) {
    const { data: getJavs, error } = await useFetch(api + '/javs/historyJav', {
            method: 'POST',
            body: {
                history: historyIds.reverse(),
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
