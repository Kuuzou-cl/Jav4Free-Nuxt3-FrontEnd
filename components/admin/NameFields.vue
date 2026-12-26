<template>
    <UiInput
        v-model="name"
        label="Name"
        :maxlength="maxlength"
        autocomplete="off"
        required
        :disabled="saved.fixedName"
        :hint="saved.fixedName ? 'The site needs this name: it cannot be changed.' : ''"
    />
    <p v-if="saved.aliases.length" class="name-fields__note">
        Former names: {{ saved.aliases.join(', ') }}. New videos that come with them are linked to this one.
    </p>
    <slot />
    <p class="name-fields__note">{{ videoCount(saved.published) }} published, {{ saved.hidden }} hidden</p>
</template>

<script setup>
// What the forms of a category and of an idol have in common.
defineProps({
    saved: { type: Object, required: true },
    maxlength: { type: Number, required: true },
});
const name = defineModel('name', { type: String, required: true });
</script>

<style scoped lang="scss">
.name-fields__note {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    overflow-wrap: anywhere;
}
</style>
