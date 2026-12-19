<template>
  <div class="page">
    <h1 class="visually-hidden">Jav4Free</h1>

    <section class="page-section" aria-labelledby="home-newest">
      <UiCarousel v-if="newestJavs.length" id="home-newest" :items="newestJavs" title="Newest JAV added" to="/javs/1/Latest J4F Added" link-label="View more">
        <template #default="{ item, index }"><CardJav :data="item" :eager="index < 2" /></template>
      </UiCarousel>
      <template v-else>
        <UiSectionHeader id="home-newest" title="Newest JAV added" to="/javs/1/Latest J4F Added" link-label="View more" />
        <UiEmptyState title="No videos yet" description="Check back soon: new videos are added every day." />
      </template>
    </section>

    <AdSlot v-if="isMobile" zone="5244428" :width="300" :height="250" />
    <AdSlot v-if="isDesktop" zone="4445412" :width="728" :height="90" />

    <section v-if="hotCategories.length" class="page-section" aria-labelledby="home-categories">
      <UiSectionHeader id="home-categories" title="Hot categories" to="/categories" link-label="All categories" />
      <ul class="chip-list">
        <li v-for="category in hotCategories" :key="category.id">
          <UiChip :to="'/categories/' + category.name + '/1'">{{ category.name }}</UiChip>
        </li>
      </ul>
    </section>

    <section class="page-section" aria-labelledby="home-latest">
      <UiSectionHeader id="home-latest" title="Latest videos added" to="/javs/1/Latest J4F Added" link-label="View more" />
      <VideoGrid :items="latestHomeJavs" :eager-count="0" :heading-level="3" />
    </section>

    <AdSlot v-if="isMobile" zone="5244434" :width="300" :height="250" />
    <AdSlot v-if="isDesktop" zone="5243932" :width="728" :height="90" />

    <section v-if="randomIdols.length" class="page-section" aria-labelledby="home-idols">
      <UiSectionHeader id="home-idols" title="Hot pornstars" to="/av-idol/1" link-label="Most viewed" />
      <ul class="portrait-grid">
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

const { data: getnewestJavs } = await useFetch(api + '/javs/getlatest?limit=' + NEWEST_BY_RELEASE);
const { data: getnewestJavsbyId } = await useFetch(api + '/javs/getlatest?limit=' + NEWEST_TOTAL + '&order=id');
const { data: getCategories } = await useFetch(api + '/categories/getHotCategories?limit=' + 6);
const { data: getJavs } = await useFetch(api + '/javs/getlatest?limit=' + 12 + '&order=id');
const { data: getIdols } = await useFetch(api + '/idols/getrandombylimit?limit=' + 6);

if (!getnewestJavs.value && !getJavs.value && !getCategories.value) {
  throw loadFailedError();
}

const newestReleases = getnewestJavs.value?.Response ?? [];
const newestAdded = (getnewestJavsbyId.value?.Response ?? [])
  .filter((jav) => !newestReleases.some((release) => release.id === jav.id));
const newestJavs = [...newestReleases, ...newestAdded].slice(0, NEWEST_TOTAL);
let hotCategories = getCategories.value?.Response ?? [];
let latestHomeJavs = getJavs.value?.Response ?? [];
let randomIdols = getIdols.value?.Response ?? [];
</script>
