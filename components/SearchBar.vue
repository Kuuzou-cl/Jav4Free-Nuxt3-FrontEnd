<template>
    <form class="search-bar" role="search" @submit.prevent="searchQuery">
        <label :for="inputId" class="visually-hidden">Search by code, idol, category or title</label>
        <Search class="search-bar__icon" :size="18" aria-hidden="true" />
        <input
            :id="inputId"
            ref="input"
            v-model="searching"
            class="search-bar__input"
            type="search"
            placeholder="Code, idol, category, title"
            autocomplete="off"
            enterkeyhint="search"
            required
        >
        <button type="submit" class="search-bar__submit" aria-label="Search">
            <ArrowRight :size="18" />
        </button>
    </form>
</template>

<script setup>
import { ArrowRight, Search } from '@lucide/vue';

const emit = defineEmits(['submitted']);
const router = useRouter();
const route = useRoute();
const inputId = useId();
const input = ref(null);

// Keep the current query visible on the results page.
const searching = ref(route.name === 'search-query-page' ? String(route.params.query ?? '') : '');

const searchQuery = () => {
    const query = searching.value.trim();
    if (!query) return;
    router.push(searchPath(query));
    emit('submitted');
};

defineExpose({ focus: () => input.value?.focus() });
</script>

<style scoped lang="scss">
.search-bar {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
}

.search-bar__icon {
    position: absolute;
    left: var(--space-3);
    color: var(--color-text-secondary);
    pointer-events: none;
}

.search-bar__input {
    width: 100%;
    height: var(--control-height);
    padding: 0 calc(var(--control-height) + var(--space-1)) 0 calc(var(--space-3) + 18px + var(--space-2));
    border: 1px solid var(--color-border-strong);
    border-radius: var(--radius-button);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    transition: border-color var(--duration-fast) var(--ease);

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

    // Hide the native clear button so it does not overlap the submit button.
    &::-webkit-search-cancel-button {
        display: none;
    }
}

.search-bar__submit {
    position: absolute;
    right: var(--space-1);
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--control-height-sm);
    height: var(--control-height-sm);
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-text-secondary);
    cursor: pointer;
    transition:
        background-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }
}
</style>
