<template>
    <div class="page login">
        <h1 class="login__title">Log in</h1>
        <!-- post: if it is sent before the page is ready, the password does not end up in the address. -->
        <form class="login__form" method="post" @submit.prevent="logIn">
            <UiInput
                v-model="user"
                label="Username"
                name="username"
                autocomplete="username"
                autocapitalize="none"
                spellcheck="false"
                maxlength="200"
                required
            >
                <template #icon="{ size }"><User :size="size" /></template>
            </UiInput>
            <UiInput
                v-model="password"
                label="Password"
                type="password"
                name="password"
                autocomplete="current-password"
                maxlength="200"
                required
                :error="error"
            >
                <template #icon="{ size }"><Lock :size="size" /></template>
            </UiInput>
            <UiButton type="submit" variant="primary" block :loading="sending">Log in</UiButton>
        </form>
    </div>
</template>

<script setup>
import { Lock, User } from '@lucide/vue';

definePageMeta({
    ageGate: false,
    middleware: async () => {
        if (await fetchAdminUser()) return navigateTo('/admin', { replace: true });
    },
});
usePageSeo({ title: 'Log in', description: 'Administration of Jav4Free.', path: '/login', index: false });

const ERRORS = {
    401: 'Incorrect username or password.',
    429: 'Too many attempts. Try again in a minute.',
    503: 'Login is not available right now.',
};

const user = ref('');
const password = ref('');
const error = ref('');
const sending = ref(false);

async function logIn() {
    if (sending.value) return;
    sending.value = true;
    error.value = '';
    try {
        await $fetch('/api/admin/session', { method: 'POST', body: { user: user.value.trim(), password: password.value } });
        await navigateTo('/admin', { replace: true });
    } catch (e) {
        error.value = ERRORS[e?.statusCode] ?? 'Something went wrong. Please try again.';
    } finally {
        sending.value = false;
    }
}
</script>

<style scoped lang="scss">
.login {
    max-width: 392px;
    padding-top: var(--space-12);
}

.login__title {
    margin: 0 0 var(--space-6);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
    text-align: center;
}

.login__form {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-6);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}
</style>
