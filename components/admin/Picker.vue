<template>
    <div class="admin-picker" @focusout="onFocusOut">
        <div class="admin-picker__field">
            <UiInput
                v-model="typed"
                :label="label"
                :placeholder="placeholder"
                role="combobox"
                autocomplete="off"
                aria-autocomplete="list"
                :aria-expanded="String(suggesting)"
                :aria-controls="listId"
                :aria-activedescendant="suggesting && matches.length ? `${listId}-${active}` : undefined"
                @focus="open = true"
                @click="open = true"
                @input="open = true"
                @keydown="onKeydown"
            />
            <ul v-show="suggesting" :id="listId" class="admin-picker__options" role="listbox" :aria-label="label">
                <li
                    v-for="(option, index) in matches"
                    :id="`${listId}-${index}`"
                    :key="option.id"
                    class="admin-picker__option"
                    :class="{ 'is-active': index === active }"
                    role="option"
                    :aria-selected="String(index === active)"
                    @mousedown.prevent="add(option)"
                    @mousemove="active = index"
                >
                    {{ option.name }}
                </li>
                <li v-if="!matches.length" class="admin-picker__none">Nothing found</li>
            </ul>
        </div>
        <UiButton class="admin-picker__browse" size="sm" :aria-expanded="String(browsing)" @click="toggleList">
            {{ browsing ? 'Close the list' : `Browse all (${options.length})` }}
            <template #icon-end="{ size }"><ChevronUp v-if="browsing" :size="size" /><ChevronDown v-else :size="size" /></template>
        </UiButton>
        <AdminPickerList v-if="browsing" v-model="model" :label="label" :options="found" />
        <ul v-if="chosen.length" class="chip-list" :aria-label="`Chosen: ${label}`">
            <li v-for="option in chosen" :key="option.id">
                <button type="button" class="admin-picker__chip" :aria-label="`Remove ${option.name}`" @click="remove(option)">
                    {{ option.name }} <X :size="14" />
                </button>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ChevronDown, ChevronUp, X } from '@lucide/vue';

// Several options of a long list, found by typing or in the whole list, which typing filters too. The model is the list of their ids.
const props = defineProps({
    label: { type: String, required: true },
    placeholder: { type: String, default: '' },
    options: { type: Array, required: true }, // { id, name }
});
const model = defineModel({ type: Array, required: true });

const MAX_MATCHES = 50;
const listId = useId();
const typed = ref('');
const open = ref(false);
const browsing = ref(false);
const suggesting = computed(() => open.value && !browsing.value);
const active = ref(0);

const chosen = computed(() => props.options.filter(({ id }) => model.value.includes(id)));
const found = computed(() => {
    const words = typed.value.toLowerCase().split(/\s+/).filter(Boolean);
    return words.length ? props.options.filter(({ name }) => words.every((word) => name.toLowerCase().includes(word))) : props.options;
});
const matches = computed(() => found.value.filter(({ id }) => !model.value.includes(id)).slice(0, MAX_MATCHES));
watch(typed, () => { active.value = 0; });

function toggleList() {
    browsing.value = !browsing.value;
    open.value = false;
}

function add(option) {
    model.value = [...model.value, option.id];
    typed.value = '';
    active.value = 0;
}

function remove(option) {
    model.value = model.value.filter((id) => id !== option.id);
}

async function move(step) {
    open.value = true;
    active.value = Math.min(Math.max(active.value + step, 0), Math.max(matches.value.length - 1, 0));
    await nextTick();
    document.getElementById(`${listId}-${active.value}`)?.scrollIntoView({ block: 'nearest' });
}

function onKeydown(event) {
    if (event.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter') {
        event.preventDefault(); // it chooses, it does not save the form
        if (suggesting.value && matches.value[active.value]) add(matches.value[active.value]);
    } else if (event.key === 'Escape') {
        open.value = false;
    }
}

function onFocusOut(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) open.value = false;
}
</script>

<style scoped lang="scss">
.admin-picker {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
}

// In the accent colour, not to be taken for one of the chosen options.
.admin-picker .admin-picker__browse {
    align-self: flex-start;
    border-color: transparent;
    background: var(--color-primary-subtle);
    color: var(--color-primary-light);

    &:hover {
        border-color: var(--color-primary-light);
    }
}

.admin-picker__field {
    position: relative;
}

.admin-picker__options {
    position: absolute;
    top: calc(100% + var(--space-1));
    right: 0;
    left: 0;
    z-index: 1;
    max-height: 240px;
    margin: 0;
    padding: var(--space-1);
    overflow-y: auto;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-button);
    background: var(--color-surface-elevated);
    box-shadow: var(--shadow-overlay);
    list-style: none;
}

.admin-picker__option,
.admin-picker__none {
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
}

.admin-picker__option {
    cursor: pointer;

    &.is-active {
        background: var(--color-primary-subtle);
        color: var(--color-primary-light);
    }
}

.admin-picker__none {
    color: var(--color-text-secondary);
}

.admin-picker__chip {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    height: var(--control-height-sm);
    padding: 0 var(--space-3);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-pill);
    background: var(--color-surface-elevated);
    color: var(--color-text);
    font: inherit;
    font-size: var(--font-size-sm);
    cursor: pointer;
    transition: background-color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated-hover);
    }
}
</style>
