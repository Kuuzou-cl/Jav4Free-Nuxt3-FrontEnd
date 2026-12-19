<template>
    <div class="page">
        <UiSectionHeader :level="1" :title="`Results for “${query}”`" :subtitle="subtitle" />

        <VideoGrid
            :items="javbysearch.Javs"
            empty-title="No results found"
            :empty-description="`Nothing matches “${query}”. Try a video code (e.g. ABC-123), an idol name or a category.`"
        >
            <template #icon="{ size }"><SearchX :size="size" /></template>
            <template #empty-action>
                <UiButton to="/categories" variant="primary">Browse categories</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="javbysearch.lastPage" :to="(p) => searchPath(query, p)" />
    </div>
</template>

<script setup>
import { SearchX } from '@lucide/vue';

const route = useRoute();

let page = route.params.page;
let query = route.params.query;

if (isNaN(page)) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

if (query == null || query == "") {
    throw invalidParamsError();
}

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

const { data: getSearch, error } = await useFetch(api+'/search/userSearch?keyword=' + encodeURIComponent(query) + '&page=' + page);

if (error.value) {
    throw loadFailedError();
}

if (getSearch.value.Response == null) {
    throw deadEndError();
}

const javbysearch = getSearch.value.Response;

const subtitle = javbysearch.lastPage > 1 ? `Page ${page} of ${javbysearch.lastPage}` : '';

useHead({
    title: '"' + query + '" | Jav4Free | Watch Adult Porn Videos ',
    meta: [
        {
            name: 'description', content: "Jav4Free, watch , Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>
