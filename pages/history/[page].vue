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
                <UiButton :to="javsPath()" variant="primary">Browse videos</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/history/' + p" />
    </div>
</template>

<script setup>
import { ClockArrowLeft } from '@lucide/vue';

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

// No history cookie yet: show the empty state instead of an error page.
let javbypage = { Javs: [], lastPage: 0 };
const historyIds = useHistory().recent();

if (historyIds.length) {
    const { data: getJavs, error } = await useFetch(api + '/javs/historyJav', {
            method: 'POST',
            body: {
                history: historyIds,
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

usePageSeo({
    title: 'History',
    description: 'The videos you watched on this device.',
    path: `/history/${page}`,
    index: false,
});
</script>
