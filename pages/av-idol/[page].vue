<template>
    <div class="page">
        <UiSectionHeader :level="1" title="AV Idols" :subtitle="`Page ${page}`" />

        <ul v-if="idolsbypage.Idols?.length" class="portrait-grid">
            <li v-for="idol in idolsbypage.Idols" :key="idol.id">
                <CardIdol :data="idol" />
            </li>
        </ul>
        <UiEmptyState v-else title="No idols yet" description="Idols appear here once their videos are published.">
            <template #icon="{ size }"><UserRound :size="size" /></template>
        </UiEmptyState>

        <UiPagination :page="page" :last-page="idolsbypage.lastPage" :to="(p) => '/av-idol/' + p" />
    </div>
</template>

<script setup>
import { UserRound } from '@lucide/vue';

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

const { data: getIdols, error } = await useFetch(api + '/idols/getidolbypage?page=' + page);

if (error.value) {
    throw loadFailedError();
}

if (getIdols.value.Response == null) {
    throw deadEndError();
}

const idolsbypage = getIdols.value.Response;

useHead({
    title: "Search for your favorite Idol on Jav4Free | Japanese Adult Videos for Free",
    meta: [
        { name: 'description', content: 'Jav4Free, Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality.' }
    ]
})
</script>
