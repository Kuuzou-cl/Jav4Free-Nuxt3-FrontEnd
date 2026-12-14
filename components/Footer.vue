<template>
  <footer class="footer mt-4">
    <div class="copyright py-3">
      <p>
        © 2023 Copyright |
        <NuxtLink to="/" tag="a"> | JAV4Free.watch || </NuxtLink>
        <LogIn :size="16" v-if="!stateUser" type="button" data-bs-toggle="modal"
          data-bs-target="#exampleModal" />
        <NuxtLink to="/dashboard">
          <User :size="16" v-if="stateUser" type="button" />
        </NuxtLink>
        ||
        <LogOut :size="16" v-if="stateUser" @click="logOut()" type="button" />
      </p>
    </div>
  </footer>
</template>

<script setup>
import { LogIn, LogOut, User } from '@lucide/vue';
const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;

const cookieEmail = useCookie('email');
const cookieToken = useCookie('token');

let stateUser = false;

if (cookieEmail.value != null && cookieToken.value != null) {
  const myHeaders = new Headers();
  myHeaders.append("authorization", cookieToken.value);

  const { data, error } = await useFetch(api + '/users/currentAlive', {
    method: 'POST',
    headers: myHeaders,
    body: { email: cookieEmail },

  })

  if (data.value.alive) {
    stateUser = data.value.alive
  } else {
    stateUser = false;
    cookieEmail.value = null;
    cookieToken.value = null;
  }

} else {
  stateUser = false;
}

const logOut = () => {
  stateUser = false;
  cookieEmail.value = null;
  cookieToken.value = null;
  reloadNuxtApp({
    path: "/",
    ttl: 1000, // default 10000
  });
}

</script>