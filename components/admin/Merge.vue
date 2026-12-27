<template>
    <section class="admin-merge" aria-labelledby="merge-title">
        <h2 id="merge-title" class="admin-merge__title">Merge into another one</h2>
        <p class="admin-merge__text">If {{ saved.name }} is repeated: its videos go to the one you choose, and {{ saved.name }} disappears.</p>
        <AdminPicker v-model="chosen" label="The one that stays" placeholder="Name" :options="saved.mergeOptions" />
        <div>
            <UiButton :disabled="!target || disabled" @click="modal.show()">
                <template #icon="{ size }"><Merge :size="size" /></template>
                Merge
            </UiButton>
        </div>
        <p v-if="target && disabled" class="admin-merge__text">Save or discard the changes above first.</p>

        <UiModal :id="MODAL" :title="target ? `Merge into ${target.name}?` : 'Merge'" description="This cannot be undone.">
            <ul v-if="target" class="admin-merge__effects">
                <li>{{ videoCount(saved.published + saved.hidden) }} of {{ saved.name }} will have {{ target.name }} instead.</li>
                <li>{{ saved.name }} is deleted. Its address leads to {{ target.name }}, and so do the new videos that come with its name.</li>
            </ul>
            <p v-if="error" class="admin-merge__error" role="alert">{{ error }}</p>
            <template #footer>
                <UiButton variant="ghost" data-bs-dismiss="modal">Cancel</UiButton>
                <UiButton variant="danger" :loading="merging" @click="merge">Merge</UiButton>
            </template>
        </UiModal>
    </section>
</template>

<script setup>
import { Merge } from '@lucide/vue';

const props = defineProps({
    list: { type: String, required: true },    // categories | idols
    saved: { type: Object, required: true },
    disabled: { type: Boolean, default: false }, // with changes to save in the form
});

const MODAL = 'merge-modal';
const modal = useModal(MODAL);
const selected = ref([]);
const merging = ref(false);
const error = ref('');

// Only one: the last chosen.
const chosen = computed({
    get: () => selected.value,
    set: (ids) => { selected.value = ids.slice(-1); },
});
const target = computed(() => props.saved.mergeOptions.find(({ id }) => id === selected.value[0]));

/**
 * Leaving the page with the modal open would leave its backdrop behind. Bootstrap ignores `hide`
 * while the modal is still opening, so it is asked again until it is closed.
 */
async function closeModal() {
    while (document.body.classList.contains('modal-open')) {
        modal.hide();
        await new Promise((resolve) => { setTimeout(resolve, 50); });
    }
}

async function merge() {
    if (merging.value) return;
    merging.value = true;
    error.value = '';
    const into = target.value.id;
    try {
        await $fetch(`/api/admin/${props.list}/${props.saved.id}/merge`, { method: 'POST', body: { into } });
        await closeModal();
        await navigateTo(`/admin/${props.list}/${into}`, { replace: true });
    } catch (e) {
        if (e?.statusCode === 401) error.value = 'Your session is over. Log in again.';
        else if (e?.statusCode === 400) error.value = `${e.data?.message}.`;
        else if (e?.statusCode === 404) error.value = 'One of the two no longer exists.';
        else error.value = 'They could not be merged. Please try again.';
    } finally {
        merging.value = false;
    }
}
</script>

<style scoped lang="scss">
.admin-merge {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    max-width: 640px;
    margin-top: var(--space-8);
    padding-top: var(--space-6);
    border-top: 1px solid var(--color-border);
}

.admin-merge__title {
    margin: 0;
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
}

.admin-merge__text {
    margin: 0;
    color: var(--color-text-secondary);
    overflow-wrap: anywhere;
}

.admin-merge__effects {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
    margin: 0;
    padding-left: var(--space-5);
}

.admin-merge__error {
    margin: var(--space-4) 0 0;
    color: var(--color-error);
}
</style>
