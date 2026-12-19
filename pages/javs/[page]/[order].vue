<template>
    <div />
</template>

<script setup>
// Old addresses of the list (/javs/2/Release Date), still in bookmarks and search engines.
definePageMeta({
    middleware: ({ params }) => {
        const sort = { 'Release Date': 'release', 'Code Name': 'code' }[params.order];
        return navigateTo(javsPath(sort, parseInt(params.page, 10) || 1), { redirectCode: 301, replace: true });
    },
});
</script>
