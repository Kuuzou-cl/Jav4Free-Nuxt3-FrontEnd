<template>
    <div class="page">
        <header class="idol-header">
            <MediaThumb class="idol-header__photo" :src="javsbyidol.Idol.poster" alt="" ratio="portrait" :label="initials" eager />
            <div class="idol-header__text">
                <p class="idol-header__eyebrow">AV Idol</p>
                <h1 class="idol-header__name">{{ javsbyidol.Idol.name }}</h1>
            </div>
        </header>

        <VideoGrid :items="javsbyidol.Javs" empty-title="No videos for this idol yet">
            <template #empty-action>
                <UiButton to="/av-idol/1" variant="primary">Browse idols</UiButton>
            </template>
        </VideoGrid>

        <UiPagination :page="page" :last-page="javsbyidol.lastPage" :to="(p) => idolPath(javsbyidol.Idol.name, p)" />
    </div>
</template>

<script setup>
const route = useRoute();
let name = route.params.name;
let page = route.params.page;

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

if (isNaN(page) || !name || name.trim().length === 0) {
    throw invalidParamsError();
}

if (page == null || page == "" || page < 1) {
    page = 1;
}

const { data: getIdol, error } = await useFetch(api + '/idols/getjavbyidol?page=' + page + '&name=' + encodeURIComponent(name));

if (error.value) {
    throw loadFailedError();
}

// An unknown idol comes back as `Idol: []` (no name).
if (getIdol.value.Response == null || !getIdol.value.Response.Idol?.name) {
    throw deadEndError();
}

const javsbyidol = getIdol.value.Response;

const initials = (javsbyidol.Idol.name || '').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();

useHead({
    title: name + " Porn Videos | Jav4Free",
    meta: [
        {
            name: 'description', content: "Jav4Free, Here you can watch every porn video of " +
                name +
                ", find the latest japanese adult videos in high quality, various Idols and categories. Every video stream quickly and with amazing quality."
        }
    ]
})
</script>

<style scoped lang="scss">
.idol-header {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    margin-bottom: var(--space-8);
}

.idol-header__photo {
    flex: 0 0 88px;

    @media (min-width: 768px) {
        flex-basis: 120px;
    }
}

.idol-header__eyebrow {
    margin: 0 0 var(--space-1);
    color: var(--color-primary-light);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.idol-header__name {
    margin: 0;
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-semibold);
}
</style>
