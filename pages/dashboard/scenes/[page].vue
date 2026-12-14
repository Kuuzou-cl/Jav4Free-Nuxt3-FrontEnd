<template>
    <div class="container-fluid">
        <h1 class="admin-title">All Scenes</h1>
        <div class="container">      
            <UiPagination :page="page" :last-page="allScenes.meta.lastPage" :to="(p) => '/dashboard/scenes/' + p" />      
            <div class="row my-2">
                <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                    <div class="table-wrap">
                        <table id="example" class="table table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Hide</th>
                                    <th>720p</th>
                                    <th>480p</th>
                                    <th>Preview</th>
                                    <th>Static</th>
                                    <th>Vtt</th>
                                    <th>Sprite</th>
                                    <th>Edit</th>
                                    <th>Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="scene in allScenes.Scenes" :key="scene.id">
                                    <th>{{ scene.code }}</th>
                                    <td>{{ scene.hide }}</td>
                                    <td>
                                        <Check :size="16" v-if="scene.video720p != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <Check :size="16" v-if="scene.video480p != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <Check :size="16" v-if="scene.videoPreview != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <Check :size="16" v-if="scene.videoStatic != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <Check :size="16" v-if="scene.videoVtt != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <Check :size="16" v-if="scene.videoSprite != 'false'"
                                            class="icon-green" />
                                        <X :size="16" v-else class="icon-red" />
                                    </td>
                                    <td>
                                        <nuxt-link :to="'/dashboard/scenes/edit/'+scene.id"
                                            class="btn button-admin">Edit</nuxt-link>
                                    </td>
                                    <td>
                                        <button class="btn button-admin">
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
    middleware: ['auth'],
    layout: 'admin',
});
const route = useRoute();
let page = route.params.page;

if (page == null || page == "" || page < 1) {
    page = "1";
}

const api = useRuntimeConfig().public.apiBase;
const { data: allScenes } = await useFetch(api + '/aws/stateFiles/scenes/?page=' + page);



const pushPage = (page) => {
    let newPage = parseInt(page);
    navigateTo('/scenes/' + newPage);
};



</script>