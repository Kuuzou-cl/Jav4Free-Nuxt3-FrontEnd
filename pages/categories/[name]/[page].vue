<template>
    <div class="page">
        <UiSectionHeader :level="1" :title="name" subtitle="Recently added videos in this category.">
            <template #actions>
                <UiButton to="/categories" variant="ghost" size="sm">
                    <template #icon="{ size }"><Tags :size="size" /></template>
                    All categories
                </UiButton>
            </template>
        </UiSectionHeader>

        <VideoGrid :items="getJavs.Javs" empty-title="No videos in this category yet">
            <template #empty-action>
                <UiButton to="/categories" variant="primary">Browse other categories</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="getJavs.lastPage" :to="(p) => categoryPath(name, p)" />
    </div>
</template>

<script setup>
import { Tags } from '@lucide/vue';

const route = useRoute();
let page = route.params.page;
let name = route.params.name;

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

if (isNaN(page) || !name || name.trim().length === 0) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

const { data: CategoryData, error } = await useFetch(api + '/categories/getJavsByCategories?page=' + page + '&name=' + encodeURIComponent(name));

if (error.value) {
    throw loadFailedError();
}

if (CategoryData.value.Response == null) {
    throw deadEndError();
}

const getJavs = CategoryData.value.Response;


useHead({
    title: "Watch the latest porn videos in the " + name + " category | Jav4Free",
    meta: [
        {
            name: 'description', content: "Jav4Free, Here you can watch" +
            name +
                " porn videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>
