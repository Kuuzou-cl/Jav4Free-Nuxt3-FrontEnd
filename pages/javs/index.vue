<template>
    <div class="page">
        <UiSectionHeader :level="1" title="All videos" :subtitle="subtitle">
            <template #actions>
                <UiSelect :model-value="sort.value" label="Order by" :options="SORTS" @update:model-value="(value) => navigateTo(javsPath(value))">
                    <template #icon="{ size }"><ArrowUpDown :size="size" /></template>
                </UiSelect>
            </template>
        </UiSectionHeader>

        <VideoGrid :items="list.Javs" />

        <UiPagination :page="page" :last-page="list.lastPage" :to="(p) => javsPath(sort.value, p)" />
    </div>
</template>

<script setup>
import { ArrowUpDown } from '@lucide/vue';

// `value` is the ?sort= of the address; the rest is what the API expects.
const SORTS = [
    { value: 'latest', label: 'Latest added', order: 'id', order2: 'desc' },
    { value: 'release', label: 'Release date', order: 'release_date', order2: 'desc' },
    { value: 'code', label: 'Code', order: 'code', order2: 'asc' },
];

const route = useRoute();
const sort = computed(() => queryOption(SORTS, route.query.sort));
const page = computed(() => Math.max(1, parseInt(queryText(route.query.page), 10) || 1));

const list = await useListFetch('/javs/getjavbypage', () => ({
    page: page.value,
    order: sort.value.order,
    order2: sort.value.order2,
}));

const subtitle = computed(() => [
    videoCount(list.value.total),
    list.value.lastPage > 1 && `Page ${page.value} of ${list.value.lastPage}`,
].filter(Boolean).join(' · '));

// The router keeps the scroll position when only the query changes.
watch(page, () => window.scrollTo({ top: 0 }));

useHead({
    title: "Recently Videos | Jav4Free | Japanese Adult Videos for Free",
    meta: [
        {
            name: 'description', content: "Jav4Free, Uploads every day, free streaming videos, Here you can find almost every Idol and Actress of japanese adult videos, find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>
