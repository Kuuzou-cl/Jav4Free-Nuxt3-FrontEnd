<template>
    <div class="container-fluid">
        <h1 class="admin-title">All idols</h1>
        <div class="container">      
            <UiPagination :page="page" :last-page="idolsbypage.lastPage" :to="(p) => '/dashboard/idols/' + p" />      
            <div class="row my-2">
                <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                    <div class="table-wrap">
                        <table id="example" class="table table-bordered table-admin">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Image</th>
                                    <th>Edit</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="idol in idolsbypage.Idols" :key="idol.id">
                                    <th>{{ idol.name }}</th>
                                    <td>
                                        <Check :size="16" v-if="idol.poster != ''"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>                                
                                    <td>
                                        <nuxt-link :to="'/dashboard/idols/edit/'+idol.id"
                                            class="btn category-title">Edit</nuxt-link>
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
    </div>
</template>

<script setup>
import { Check, X } from '@lucide/vue';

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

const { data: getIdols } = await useFetch(api + '/idols/getidolbypage?page=' + page);

if (getIdols.value.Response == null) {
    throw createError({ statusCode: 404, statusMessage: 'You found a dead end!' })
}

const idolsbypage = getIdols.value.Response;





</script>