<template>
    <div class="ui-field" :class="{ 'has-error': error }">
        <label :for="inputId" class="ui-field__label" :class="{ 'visually-hidden': hideLabel }">
            {{ label }}<span v-if="required" class="ui-field__required" aria-hidden="true"> *</span>
        </label>
        <div class="ui-field__control">
            <span v-if="$slots.icon" class="ui-field__icon"><slot name="icon" :size="18" /></span>
            <input
                :id="inputId"
                v-model="model"
                v-bind="$attrs"
                class="ui-field__input"
                :class="{ 'has-icon': $slots.icon }"
                :type="type"
                :required="required"
                :aria-invalid="error ? 'true' : undefined"
                :aria-describedby="describedBy"
            >
        </div>
        <p v-if="error" :id="`${inputId}-error`" class="ui-field__error" role="alert">{{ error }}</p>
        <p v-else-if="hint" :id="`${inputId}-hint`" class="ui-field__hint">{{ hint }}</p>
    </div>
</template>

<script setup>
defineOptions({ inheritAttrs: false });

const props = defineProps({
    label: { type: String, required: true },
    type: { type: String, default: 'text' },
    id: { type: String, default: null },
    hint: { type: String, default: '' },
    error: { type: String, default: '' },
    required: { type: Boolean, default: false },
    hideLabel: { type: Boolean, default: false },
});

const model = defineModel({ type: [String, Number], default: '' });
const autoId = useId();
const inputId = computed(() => props.id || autoId);
const describedBy = computed(() => {
    if (props.error) return `${inputId.value}-error`;
    if (props.hint) return `${inputId.value}-hint`;
    return undefined;
});
</script>

<style scoped lang="scss">
.ui-field {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
}

.ui-field__label {
    color: var(--color-text);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
}

.ui-field__required {
    color: var(--color-text-secondary);
}

.ui-field__control {
    position: relative;
}

.ui-field__icon {
    position: absolute;
    top: 50%;
    left: var(--space-3);
    display: flex;
    color: var(--color-text-secondary);
    transform: translateY(-50%);
    pointer-events: none;
}

.ui-field__input {
    width: 100%;
    height: var(--control-height);
    padding: 0 var(--space-3);
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-button);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    transition: border-color var(--duration-fast) var(--ease);

    &.has-icon {
        padding-left: calc(var(--space-3) + 18px + var(--space-2));
    }

    &::placeholder {
        color: var(--color-text-disabled);
    }

    &:hover {
        border-color: var(--color-text-secondary);
    }

    &:focus-visible {
        border-color: var(--color-primary-light);
        outline-offset: 0;
    }

    &:disabled {
        border-color: var(--color-border);
        background: var(--color-bg);
        color: var(--color-text-disabled);
    }
}

.has-error .ui-field__input {
    border-color: var(--color-error);
}

.ui-field__hint,
.ui-field__error {
    margin: 0;
    font-size: var(--font-size-xs);
}

.ui-field__hint {
    color: var(--color-text-secondary);
}

.ui-field__error {
    color: var(--color-error);
}
</style>
