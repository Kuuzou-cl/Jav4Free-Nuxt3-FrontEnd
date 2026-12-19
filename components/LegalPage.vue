<template>
    <div class="page">
        <article class="legal">
            <UiSectionHeader :level="1" :title="title" :subtitle="updated ? `Last updated: ${updated}` : ''" />
            <slot />
        </article>
    </div>
</template>

<script setup>
// Text pages: terms, privacy, content removal and contact.
defineProps({
    title: { type: String, required: true },
    updated: { type: String, default: '' },
});
</script>

<style scoped lang="scss">
.legal {
    max-width: 720px;
    color: var(--color-text-secondary);
    font-size: var(--font-size-md);

    :slotted(h2) {
        margin: var(--space-8) 0 var(--space-2);
        color: var(--color-text);
        font-size: var(--font-size-lg);
        font-weight: var(--font-weight-semibold);
    }

    :slotted(p),
    :slotted(ul),
    :slotted(ol) {
        margin: 0 0 var(--space-3);
    }

    :slotted(li) {
        margin-bottom: var(--space-1);
    }
}
</style>
