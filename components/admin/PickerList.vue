<template>
    <div class="picker-list">
        <div v-if="sections.length > 1" class="picker-list__letters" role="group" :aria-label="`${label}: go to a letter`">
            <button v-for="section in sections" :key="section.letter" type="button" class="picker-list__letter" @click="goTo(section.letter)">
                {{ section.letter }}
            </button>
        </div>
        <div ref="scroller" class="picker-list__scroll" role="group" :aria-label="`All: ${label}`">
            <section v-for="section in sections" :key="section.letter" :data-letter="section.letter">
                <p class="picker-list__heading">{{ section.letter }}</p>
                <div class="picker-list__options">
                    <label v-for="option in section.options" :key="option.id" class="picker-list__option">
                        <input v-model="model" class="form-check-input" type="checkbox" :value="option.id">
                        <span>{{ option.name }}</span>
                    </label>
                </div>
            </section>
            <p v-if="!sections.length" class="picker-list__none">Nothing found</p>
        </div>
    </div>
</template>

<script setup>
// Every option of an AdminPicker, by first letter, to look through them and tick them.
const props = defineProps({
    label: { type: String, required: true },
    options: { type: Array, required: true }, // { id, name }, by name
});
const model = defineModel({ type: Array, required: true });

const scroller = ref(null);

const letterOf = (name) => name.normalize('NFD').charAt(0).toUpperCase().replace(/[^A-Z]/, '#');

const sections = computed(() => {
    const byLetter = new Map();
    for (const option of props.options) {
        const letter = letterOf(option.name);
        if (!byLetter.has(letter)) byLetter.set(letter, []);
        byLetter.get(letter).push(option);
    }
    return [...byLetter].map(([letter, options]) => ({ letter, options })).sort((a, b) => (a.letter < b.letter ? -1 : 1));
});

// After a search, the list starts from the top.
watch(() => props.options, () => { if (scroller.value) scroller.value.scrollTop = 0; });

// Only the list moves, not the page.
function goTo(letter) {
    const section = scroller.value.querySelector(`[data-letter="${letter}"]`);
    scroller.value.scrollTo({ top: section.offsetTop, behavior: 'smooth' });
}
</script>

<style scoped lang="scss">
.picker-list {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.picker-list__letters {
    display: flex;
    flex-wrap: wrap;
    padding: var(--space-2);
    border-bottom: 1px solid var(--color-border);
}

.picker-list__letter {
    min-width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--color-text-secondary);
    font: inherit;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    cursor: pointer;

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }
}

.picker-list__scroll {
    position: relative;
    height: 320px;
    overflow-y: auto;
    overscroll-behavior: contain;
}

.picker-list__heading {
    position: sticky;
    top: 0;
    z-index: 1;
    margin: 0;
    padding: var(--space-1) var(--space-4);
    background: var(--color-surface-elevated);
    color: var(--color-primary-light);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
}

.picker-list__options {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    padding: var(--space-2);
}

.picker-list__option {
    display: flex;
    gap: var(--space-2);
    padding: var(--space-2);
    border-radius: var(--radius-sm);
    cursor: pointer;

    &:hover {
        background: var(--color-surface-hover);
    }

    &:has(:checked) {
        color: var(--color-primary-light);
    }

    span {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .form-check-input {
        flex-shrink: 0;
    }
}

.picker-list__none {
    margin: 0;
    padding: var(--space-4);
    color: var(--color-text-secondary);
}
</style>
