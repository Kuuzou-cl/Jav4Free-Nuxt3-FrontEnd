<template>
    <div class="ui-select">
        <label :for="id" class="visually-hidden">{{ label }}</label>
        <span v-if="$slots.icon" class="ui-select__icon"><slot name="icon" :size="16" /></span>
        <select :id="id" v-model="model" class="form-select form-select-sm" :class="{ 'has-icon': $slots.icon }">
            <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
    </div>
</template>

<script setup>
// Order or filter of a list. `label` is only for screen readers.
defineProps({
    label: { type: String, required: true },
    options: { type: Array, required: true }, // { value, label }
});

const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<style scoped lang="scss">
.ui-select {
    position: relative;
    display: flex;
    align-items: center;
    min-width: 0;
}

.ui-select__icon {
    position: absolute;
    left: var(--space-3);
    display: flex;
    color: var(--color-text-secondary);
    pointer-events: none;
}

.ui-select .form-select {
    height: var(--control-height-sm);
    text-overflow: ellipsis;

    &.has-icon {
        padding-left: calc(var(--space-3) + 16px + var(--space-2));
    }
}
</style>
