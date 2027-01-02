<template>
    <div class="page">
        <NuxtLink :to="item.back.value" class="item-form__back"><ArrowLeft :size="16" /> {{ label }}</NuxtLink>
        <UiSectionHeader class="item-form__header" :level="1" :title="title">
            <template v-if="site || $slots.actions" #actions>
                <slot name="actions" />
                <UiButton v-if="site" :to="site" size="sm">
                    <template #icon="{ size }"><ExternalLink :size="size" /></template>
                    View on site
                </UiButton>
            </template>
        </UiSectionHeader>

        <div class="item-form__columns" :class="[`item-form__columns--${media}`]">
            <div v-if="$slots.media"><slot name="media" /></div>
            <form class="item-form__fields" @submit.prevent="item.save">
                <slot />
                <div class="item-form__actions">
                    <UiButton type="submit" variant="primary" :loading="item.saving.value" :disabled="!item.changed.value">Save</UiButton>
                    <UiButton v-if="item.changed.value && !item.saving.value" variant="ghost" @click="item.reset">Discard changes</UiButton>
                    <p class="item-form__result" :class="{ 'is-error': item.error.value }" role="status">{{ result }}</p>
                </div>
            </form>
        </div>
        <slot name="after" />
    </div>
</template>

<script setup>
import { ArrowLeft, ExternalLink } from '@lucide/vue';

// Page to edit one item of the admin area: the fields go in the default slot, and other buttons in `actions`.
const props = defineProps({
    item: { type: Object, required: true },    // what useAdminItem returns
    label: { type: String, required: true },   // of the list to go back to
    title: { type: String, required: true },
    site: { type: String, default: '' },       // its page for the visitors, if it has one
    media: { type: String, default: 'cover' }, // cover | portrait | none
});

const result = computed(() => {
    const { error, justSaved, changed } = props.item;
    return error.value || (justSaved.value && !changed.value ? 'Saved.' : '');
});
</script>

<style scoped lang="scss">
.item-form__back {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    margin-bottom: var(--space-3);
    color: var(--color-text-secondary);

    &:hover {
        color: var(--color-text);
    }
}

// On a phone the buttons go below the title when they do not fit beside it.
.item-form__header {
    flex-wrap: wrap;
    row-gap: var(--space-2);

    :deep(.ui-section-header__actions) {
        flex-shrink: 1;
        flex-wrap: wrap;
    }
}

.item-form__columns {
    display: grid;
    gap: var(--space-6);
    align-items: start;

    @media (min-width: 768px) {
        grid-template-columns: minmax(200px, 360px) minmax(0, 640px);
    }
}

.item-form__columns--portrait {
    > :first-child {
        max-width: 200px;
    }

    @media (min-width: 768px) {
        grid-template-columns: 200px minmax(0, 640px);
    }
}

.item-form__columns--none {
    grid-template-columns: minmax(0, 640px);
}

.item-form__fields {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
    min-width: 0;
}

.item-form__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
}

.item-form__result {
    margin: 0;
    color: var(--color-success);

    &.is-error {
        color: var(--color-error);
    }
}
</style>
