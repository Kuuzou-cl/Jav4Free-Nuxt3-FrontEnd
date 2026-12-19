<template>
    <UiSectionHeader :id="id" :title="title" :level="level" :to="to" :link-label="linkLabel">
        <template #actions>
            <div v-show="scrollable" class="ui-carousel__controls">
                <UiIconButton label="Previous" variant="secondary" size="sm" :aria-disabled="atStart" :aria-controls="trackId" @click="scroll(-1)">
                    <template #default="{ size }"><ChevronLeft :size="size" /></template>
                </UiIconButton>
                <UiIconButton label="Next" variant="secondary" size="sm" :aria-disabled="atEnd" :aria-controls="trackId" @click="scroll(1)">
                    <template #default="{ size }"><ChevronRight :size="size" /></template>
                </UiIconButton>
            </div>
        </template>
    </UiSectionHeader>
    <div class="ui-carousel" :class="{ 'ui-carousel--compact': compact }">
        <ul :id="trackId" ref="track" class="ui-carousel__track" :aria-label="title" @scroll.passive="update">
            <li v-for="(item, index) in items" :key="item.id" class="ui-carousel__item">
                <slot :item="item" :index="index" />
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ChevronLeft, ChevronRight } from '@lucide/vue';

// Section with its title and a row of cards that scrolls sideways: by touch, wheel or
// keyboard (native scrolling), or with the arrows, which move one screenful.
defineProps({
    items: { type: Array, required: true }, // each with an `id`
    title: { type: String, required: true },
    level: { type: Number, default: 2 },
    id: { type: String, default: undefined },
    to: { type: [String, Object], default: null },
    linkLabel: { type: String, default: 'View all' },
    compact: { type: Boolean, default: false }, // small cards (CardScene): up to 5 at once
});

const trackId = useId();
const track = ref(null);
const atStart = ref(true);
const atEnd = ref(false);
const scrollable = computed(() => !(atStart.value && atEnd.value));

function update() {
    const { scrollLeft, clientWidth, scrollWidth } = track.value;
    atStart.value = scrollLeft <= 1;
    atEnd.value = scrollLeft + clientWidth >= scrollWidth - 1;
}

function scroll(direction) {
    track.value.scrollBy({ left: direction * track.value.clientWidth });
}

let observer;
onMounted(() => {
    observer = new ResizeObserver(update); // also runs once at the start
    observer.observe(track.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="scss">
.ui-carousel {
    container-type: inline-size;
}

// One card, with the edge of the next one in sight; 2 and 3 as soon as they fit at 480px each.
.ui-carousel__track {
    --columns: 1;
    --peek: var(--space-8);

    position: relative; // clips the visually hidden (absolute) texts of the cards too
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: calc((100% - var(--peek) - (var(--columns) - 1) * var(--grid-gap)) / var(--columns));
    gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    list-style: none;

    &::-webkit-scrollbar {
        display: none;
    }

    @media (prefers-reduced-motion: no-preference) {
        scroll-behavior: smooth;
    }

    @container (min-width: 976px) {
        --columns: 2;
        --peek: 0px;
    }

    @container (min-width: 1472px) {
        --columns: 3;
    }
}

// Small cards: as many as a `.media-grid` of the same width would show.
.ui-carousel--compact .ui-carousel__track {
    --peek: 25%;

    @container (min-width: 480px) {
        --columns: 2;
        --peek: var(--space-8);
    }

    @container (min-width: 812px) {
        --columns: 3;
        --peek: 0px;
    }

    @container (min-width: 1088px) {
        --columns: 4;
    }

    @container (min-width: 1364px) {
        --columns: 5;
    }
}

.ui-carousel__item {
    min-width: 0;
    scroll-snap-align: start;

    &:only-child {
        width: calc(100% + var(--peek));

        .ui-carousel--compact & {
            width: 100%;
        }
    }
}

.ui-carousel__controls {
    display: flex;
    gap: var(--space-2);

    // Phones: swiping is enough, and the header has no room for the arrows.
    @media (max-width: 575.98px) and (pointer: coarse) {
        display: none;
    }
}
</style>
