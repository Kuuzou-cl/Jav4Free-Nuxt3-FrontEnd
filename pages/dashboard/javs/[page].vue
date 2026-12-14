<template>
    <div class="container">
        <h1 class="admin-title">All JAVS</h1>
        <UiPagination :page="page" :last-page="javbypage.lastPage" :to="(p) => '/dashboard/javs/' + p" />
        <div class="row my-2">
            <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                <div class="table-wrap">
                    <table class="table table-bordered table-admin">
                        <thead>
                            <tr>
                                <th>Code</th>
                                <th>Hide</th>
                                <th>Poster</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="jav in javbypage.Javs" :key="jav.id">
                                <th>{{ jav.code }}</th>
                                <td>{{ jav.hide }}</td>
                                <td>
                                    {{ jav.poster }}
                                </td>
                                <td>
                                    <nuxt-link :to="'/dashboard/javs/edit/' + jav.id" class="btn category-title">Edit</nuxt-link>
                                </td>
                                <td>
                                    <button class="btn category-title">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

definePageMeta({
    middleware: [
        'auth'
    ],
    layout: "admin"
});

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;
const route = useRoute();
let page = route.params.page;

if (page == null || page == "" || page < 1) {
    page = "1";
}

const { data: getJavs } = await useFetch(api + '/javs/getalljavbypage?page=' + page);

if (getJavs.value.Response == null) {
    throw createError({ statusCode: 404, statusMessage: 'You found a dead end!' })
}

const javbypage = getJavs.value.Response;





</script>