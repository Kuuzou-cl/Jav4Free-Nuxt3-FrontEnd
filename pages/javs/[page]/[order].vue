<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Recently added videos" :subtitle="`Page ${page}`">
            <template #actions>
                <label for="javs-order" class="visually-hidden">Order by</label>
                <div class="order-select">
                    <ArrowUpDown :size="16" class="order-select__icon" aria-hidden="true" />
                    <select id="javs-order" class="form-select form-select-sm" :value="orderBy" @change="changeSelectedOrder($event.target.value)">
                        <option v-for="option in orderOptions" :key="option" :value="option">{{ option }}</option>
                    </select>
                </div>
            </template>
        </UiSectionHeader>

        <VideoGrid :items="javbypage.Javs" />

        <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/javs/' + p + '/' + orderBy" />
    </div>
</template>

<script setup>
import { ArrowUpDown } from '@lucide/vue';

const route = useRoute();

let page = route.params.page;

let orderBy = ref(route.params.order);

if (isNaN(page)) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

if (orderBy.value == null || orderBy.value == "") {
    orderBy.value = 'Latest J4F Added';
}

const orderOptions = ['Latest J4F Added', 'Release Date', 'Code Name'];

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

let tempOrder;
let tempOrder2;

if (orderBy.value == 'Latest J4F Added') {
    tempOrder = 'id';
    tempOrder2 = 'desc';
} else if (orderBy.value == 'Release Date') {
    tempOrder = 'release_date';
    tempOrder2 = 'desc';
} else if (orderBy.value == 'Code Name') {
    tempOrder = 'code';
    tempOrder2 = 'asc';
}

const { data: getJavs, error } = await useFetch(api + '/javs/getjavbypage?page=' + page + '&order=' + tempOrder + '&order2=' + tempOrder2);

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

const changeSelectedOrder = (order) => {
    if (order != orderBy.value) {
        orderBy.value = order;
        reloadNuxtApp({
            path: "/javs/1/" + orderBy.value,
            ttl: 1000, // default 10000
        });
    }
}

</script>

<style scoped lang="scss">
.order-select {
    position: relative;
    display: flex;
    align-items: center;
}

.order-select__icon {
    position: absolute;
    left: var(--space-3);
    color: var(--color-text-secondary);
    pointer-events: none;
}

.order-select .form-select {
    height: var(--control-height-sm);
    padding-left: calc(var(--space-3) + 16px + var(--space-2));
}
</style>
