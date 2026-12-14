<template>
    <UiModal id="login-modal" title="Log in" description="Access your favorites on every device." size="sm">
        <form class="login-form" novalidate @submit.prevent="login">
            <UiInput v-model="email" label="Email" type="email" autocomplete="email" required />
            <UiInput v-model="password" label="Password" type="password" autocomplete="current-password" required />
            <p v-if="errorMessage" class="login-form__error" role="alert">{{ errorMessage }}</p>
            <UiButton type="submit" variant="primary" block :loading="loading">
                <template #icon="{ size }"><LogIn :size="size" /></template>
                Log in
            </UiButton>
        </form>
    </UiModal>
</template>

<script setup>
import { LogIn } from '@lucide/vue';

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');

const runtimeConfig = useRuntimeConfig();
const api = runtimeConfig.public.apiBase;
const cookieEmail = useCookie('email');
const cookieToken = useCookie('token');

// Same request and cookie handling as before; adds loading and error feedback.
const login = async () => {
    errorMessage.value = '';
    if (!email.value || !password.value) {
        errorMessage.value = 'Enter your email and password.';
        return;
    }
    loading.value = true;
    const data = await $fetch(api + '/users/login', {
        method: 'POST',
        body: { email: email.value, password: password.value }
    }).catch(() => null);
    if (data?.token != null && !data.error) {
        cookieEmail.value = email.value;
        cookieToken.value = data.token;
        reloadNuxtApp({
            path: "/",
            ttl: 1000, // default 10000
        });
    } else {
        loading.value = false;
        errorMessage.value = data ? 'Incorrect email or password.' : 'Could not reach the server. Try again.';
    }
};
</script>

<style scoped lang="scss">
.login-form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
}

.login-form__error {
    margin: 0;
    color: var(--color-error);
    font-size: var(--font-size-sm);
}
</style>
