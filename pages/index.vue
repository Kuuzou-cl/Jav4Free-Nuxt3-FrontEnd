<template>
  <div class="page">
    <h1 class="visually-hidden">Jav4Free</h1>

    <section class="page-section" aria-labelledby="home-newest">
      <UiCarousel v-if="newestJavs.length" id="home-newest" :items="newestJavs" title="Newest JAV added" :to="javsPath('release')" link-label="View more">
        <template #default="{ item, index }"><CardJav :data="item" :eager="index < 2" /></template>
      </UiCarousel>
      <template v-else>
        <UiSectionHeader id="home-newest" title="Newest JAV added" :to="javsPath('release')" link-label="View more" />
        <UiEmptyState title="No videos yet" description="Check back soon: new videos are added every day." />
      </template>
    </section>

    <section v-if="continueWatching.length" class="page-section" aria-labelledby="home-continue">
      <UiCarousel id="home-continue" :items="continueWatching" title="Continue watching" to="/history/1" link-label="History" compact>
        <template #default="{ item }"><CardScene :data="item" /></template>
      </UiCarousel>
    </section>

    <AdSlot v-if="isMobile" zone="5244428" :width="300" :height="250" />
    <AdSlot v-if="isDesktop" zone="4445412" :width="728" :height="90" />

    <section v-if="hotCategories.length" class="page-section" aria-labelledby="home-categories">
      <UiSectionHeader id="home-categories" title="Hot categories" to="/categories" link-label="All categories" />
      <ul class="chip-list">
        <li v-for="category in hotCategories" :key="category.id">
          <UiChip :to="categoryPath(category.name)">{{ category.name }}</UiChip>
        </li>
      </ul>
    </section>

    <section v-if="latestHomeJavs.length" class="page-section home-latest" aria-labelledby="home-latest">
      <UiSectionHeader id="home-latest" title="Latest videos added" :to="javsPath()" link-label="View more" />
      <VideoGrid :items="latestHomeJavs" :eager-count="0" :heading-level="3" />
    </section>

    <AdSlot v-if="isMobile" zone="5244434" :width="300" :height="250" />
    <AdSlot v-if="isDesktop" zone="5243932" :width="728" :height="90" />

    <section v-if="randomIdols.length" class="page-section" aria-labelledby="home-idols">
      <UiSectionHeader id="home-idols" title="Hot Idols" to="/av-idol/1" link-label="All idols" />
      <ul class="portrait-grid portrait-grid--short">
        <li v-for="idol in randomIdols" :key="idol.id">
          <CardIdol :data="idol" />
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>

const { isDesktop, isMobile } = useDevice();

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

// "Newest JAV added": the last releases, completed with the last videos added.
const NEWEST_TOTAL = 8;
const NEWEST_BY_RELEASE = 4;
// "Latest videos added": the ones that follow, without those already in the carousel.
// 15 fill three rows of 5 columns; with fewer columns only 12 show (see the styles).
const LATEST_TOTAL = 15;
const CONTINUE_TOTAL = 10;

const { data: getnewestJavs } = await useFetch(api + '/javs/getlatest?limit=' + NEWEST_BY_RELEASE);
const { data: getCategories } = await useFetch(api + '/categories/getHotCategories?limit=' + 6);
const { data: getJavs } = await useFetch(api + '/javs/getlatest?limit=' + (NEWEST_TOTAL + LATEST_TOTAL) + '&order=id');
const { data: getIdols } = await useFetch(api + '/idols/getrandombylimit?limit=' + 8);

// Optional: if it fails, the page simply goes without this section.
const historyIds = useHistory().recent();
const { data: getHistory } = await useFetch(api + '/javs/historyJav', {
  method: 'POST',
  body: { history: historyIds, page: 1 },
  immediate: historyIds.length > 0,
});
const continueWatching = getHistory.value?.Response?.Javs?.slice(0, CONTINUE_TOTAL) ?? [];

if (!getnewestJavs.value && !getJavs.value && !getCategories.value) {
  throw loadFailedError();
}

usePageSeo({
  title: 'Jav4Free | Japanese Adult Videos for Free',
  description: 'Stream Japanese adult videos free on Jav4Free: new JAV every day, by idol, category or code.',
  path: '/',
});

const newestReleases = getnewestJavs.value?.Response ?? [];
const lastAdded = (getJavs.value?.Response ?? [])
  .filter((jav) => !newestReleases.some((release) => release.id === jav.id));
const inCarousel = NEWEST_TOTAL - newestReleases.length;
const newestJavs = [...newestReleases, ...lastAdded.slice(0, inCarousel)];
const latestHomeJavs = lastAdded.slice(inCarousel, inCarousel + LATEST_TOTAL);
let hotCategories = getCategories.value?.Response ?? [];
let randomIdols = getIdols.value?.Response ?? [];
</script>

<style scoped lang="scss">
.home-latest {
  container-type: inline-size;
}

// .media-grid has 5 columns from this width (5 cards of 260px and 4 gaps of 16px). With 1 to 4
// columns, 12 videos fill every row.
@container (max-width: 1363.98px) {
  .home-latest :deep(.media-grid > :nth-child(n + 13)) {
    display: none;
  }
}
</style>
