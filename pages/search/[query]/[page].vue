<template>
    <div class="page">
        <UiSectionHeader :level="1" :title="`Results for “${query}”`" :subtitle="subtitle" />

        <p v-if="javbysearch.corrected" class="search-note" role="status">Showing results for “{{ javbysearch.corrected }}”.</p>
        <p v-if="javbysearch.partial" class="search-note" role="status">No video matches every word. These match some of them.</p>

        <ul v-if="related.length" class="chip-list search-related" aria-label="Matching idols and categories">
            <li v-for="item in related" :key="item.to">
                <UiChip :to="item.to" :variant="item.idol ? 'accent' : 'neutral'">
                    <template #icon="{ size }"><component :is="item.idol ? UserRound : Tags" :size="size" /></template>
                    {{ item.name }}
                </UiChip>
            </li>
        </ul>

        <VideoGrid
            :items="javbysearch.Javs"
            empty-title="No results found"
            :empty-description="`Nothing matches “${query}”. Try a video code (e.g. ABC-123), an idol, a category or a word of the title.`"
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
import { SearchX, Tags, UserRound } from '@lucide/vue';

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

const subtitle = [
    javbysearch.total && `${javbysearch.total} ${javbysearch.total === 1 ? 'video' : 'videos'}`,
    javbysearch.lastPage > 1 && `Page ${page} of ${javbysearch.lastPage}`,
].filter(Boolean).join(' · ');

// Idols and categories named in the search, as shortcuts to their pages.
const MAX_RELATED = 6;
const related = [
    ...(javbysearch.Idols ?? []).slice(0, MAX_RELATED).map(({ name }) => ({ name, to: idolPath(name), idol: true })),
    ...(javbysearch.Categories ?? []).slice(0, MAX_RELATED).map(({ name }) => ({ name, to: categoryPath(name), idol: false })),
];

useHead({
    title: '"' + query + '" | Jav4Free | Watch Adult Porn Videos ',
    meta: [
        {
            name: 'description', content: "Jav4Free, watch , Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>


<style scoped lang="scss">
.search-note {
    margin: 0 0 var(--space-4);
    color: var(--color-text-secondary);
}

.search-related {
    margin-bottom: var(--space-6);
}
</style>
