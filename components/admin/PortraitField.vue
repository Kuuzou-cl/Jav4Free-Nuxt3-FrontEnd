<template>
    <UiInput
        v-model="model"
        label="Portrait address"
        type="url"
        placeholder="https://"
        maxlength="500"
        autocomplete="off"
        :hint="automatic ? 'Leave it empty to have one made from a cover, if there is a suitable one.' : ''"
    />
</template>

<script setup>
defineProps({
    automatic: { type: Boolean, default: true }, // whether a script makes the missing one
});
const model = defineModel({ type: String, required: true });
</script>
