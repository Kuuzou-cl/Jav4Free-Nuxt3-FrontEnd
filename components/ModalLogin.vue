<template>
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-body">
                    <div class="division">
                        <div class="row row-title my-4 py-2">
                            <div class="col-lg-12 text-center">
                                <h6 class="title">Jav4free Area</h6>
                            </div>
                        </div>
                    </div>
                    <form class="myform px-4">
                        <div class="form-group">
                            <input type="email" class="form-control" placeholder="Email" v-model="email">
                        </div>
                        <div class="form-group">
                            <input type="password" class="form-control" placeholder="Password" v-model="password">
                        </div>
                        <div class="form-group mt-3">
                            <button @click="login()" type="button" class="btn btn-block btn-primary btn-lg">
                                <font-awesome-icon icon="fa-solid fa-right-to-bracket" /> Log In
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
let email = '';
let password = '';

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

const login = async () => {
    const { data, error } = await useFetch(api + '/users/login', {
        method: 'POST',
        body: { email, password }
    })
    if (data._rawValue.token != null && !data._rawValue.error) {
        const cookieEmail = useCookie('email');
        cookieEmail.value = email;
        const cookieToken = useCookie('token');
        cookieToken.value = data._rawValue.token;
        reloadNuxtApp({
            path: "/",
            ttl: 1000, // default 10000
        });
    }
};

</script>
