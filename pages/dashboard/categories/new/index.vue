<template>
    <div class="container-fluid">
        <h1 class="admin-title">New Category</h1>
        <div class="container">
            <div class="row my-4">
                <div class="col-lg-12">
                    <div class="row">
                        <div class="col-lg-12">
                            <label class="title-input-admin" for="f-category-name">Category Name</label>
                            <input id="f-category-name" v-model="newCategoryName" class="input-admin"
                                placeholder="Enter category name" />
                        </div>
                    </div>
                </div>
            </div>
            <div class="row my-2">
                <div class="col-lg-12 d-flex justify-content-center">
                    <button class="btn btn-success" @click="postCategory()">
                        Add Category
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    middleware: ['auth'],
    layout: 'admin',
});

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

let newCategoryName = "";

const postCategory = async () => {
    const cookieToken = useCookie('token');
    const cookieBearer = 'Bearer ' + cookieToken.value;
    const myHeaders = new Headers();
    myHeaders.append("authorization", cookieBearer);

    const { data, error } = await useFetch(api+'/categories/newCategory', {
        method: 'POST',
        headers: myHeaders,
        body: {
            name: newCategoryName       
        }
    })

    reloadNuxtApp({
        path: "/dashboard/categories",
        ttl: 1000, // default 10000
    });

};

</script>