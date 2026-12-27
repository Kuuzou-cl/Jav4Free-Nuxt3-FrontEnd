<template>
    <Heart :size="size" :fill="filled ? 'currentColor' : 'none'" aria-hidden="true" />
</template>

<script setup>
import { Heart } from '@lucide/vue';

// The mark of the favorites, everywhere they appear: a heart here, a star in JavVerse. Only this
// file differs between both sites.
defineProps({
    size: { type: Number, default: 20 },
    filled: { type: Boolean, default: false },
});
</script>
