<template>
    <a v-if="email" :href="`mailto:${email}`">{{ email }}</a>
    <span v-else>(address not available yet)</span>
</template>

<script setup>
const email = useRuntimeConfig().public.contactEmail;
</script>
