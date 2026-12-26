<template>
    <div class="page jav-edit">
        <NuxtLink :to="back" class="jav-edit__back"><ArrowLeft :size="16" /> JAVs</NuxtLink>
        <UiSectionHeader :level="1" :title="jav.code">
            <template v-if="!jav.hide" #actions>
                <UiButton :to="javPath(jav.code)" size="sm">
                    <template #icon="{ size }"><ExternalLink :size="size" /></template>
                    View on site
                </UiButton>
            </template>
        </UiSectionHeader>

        <div class="jav-edit__columns">
            <MediaThumb :src="jav.poster ?? ''" :label="jav.code" eager />

            <form class="jav-edit__form" @submit.prevent="save">
                <div v-if="notes.length" class="jav-edit__notes">
                    <TriangleAlert :size="18" />
                    <ul>
                        <li v-for="note in notes" :key="note">{{ note }}</li>
                    </ul>
                </div>

                <UiInput v-model="form.title" label="Title" maxlength="500" autocomplete="off" />
                <UiInput v-model="form.release_date" label="Release date" type="date" min="1000-01-01" max="9999-12-31" />
                <AdminPicker v-model="form.idols" label="Idols" placeholder="Add an idol" :options="jav.options.idols" />
                <AdminPicker v-model="form.categories" label="Categories" placeholder="Add a category" :options="jav.options.categories" />

                <div class="form-check form-switch">
                    <input :id="publishedId" v-model="form.published" class="form-check-input" type="checkbox" role="switch">
                    <label :for="publishedId" class="form-check-label">Published <span class="jav-edit__hint">(visible on the site)</span></label>
                </div>

                <div class="jav-edit__actions">
                    <UiButton type="submit" variant="primary" :loading="saving" :disabled="!changed">Save</UiButton>
                    <UiButton v-if="changed && !saving" variant="ghost" @click="reset">Discard changes</UiButton>
                    <p class="jav-edit__result" :class="{ 'is-error': error }" role="status">{{ error || (saved && !changed ? 'Saved.' : '') }}</p>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ArrowLeft, ExternalLink, TriangleAlert } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });

const endpoint = `/api/admin/javs/${encodeURIComponent(String(useRoute().params.id))}`;
const publishedId = useId();

const { data, error: loadError } = await useFetch(endpoint);
if (loadError.value) throw loadError.value.statusCode === 404 ? deadEndError() : loadFailedError();

const jav = shallowRef(data.value.Response);
usePageSeo(() => ({ title: `Admin: ${jav.value.code}`, description: 'Administration of Jav4Free.', path: '/admin/javs', index: false }));

const ids = (list) => list.map(({ id }) => id).sort((a, b) => a - b);
const valuesOf = (row) => ({
    title: row.title ?? '',
    release_date: row.release_date ?? '',
    idols: ids(row.idols),
    categories: ids(row.categories),
    published: !row.hide,
});

const form = ref(valuesOf(jav.value));
const saving = ref(false);
const saved = ref(false);
const error = ref('');

/** Only what is different from the saved video, as the API takes it. */
const changes = computed(() => {
    const before = valuesOf(jav.value);
    const { title, release_date, idols, categories, published } = form.value;
    const sameIds = (a, b) => a.length === b.length && a.every((id) => b.includes(id));
    return {
        ...(title.trim() !== before.title.trim() && { title }),
        ...(release_date !== before.release_date && { release_date: release_date || null }),
        ...(!sameIds(idols, before.idols) && { idols }),
        ...(!sameIds(categories, before.categories) && { categories }),
        ...(published !== before.published && { hide: !published }),
    };
});
const changed = computed(() => Object.keys(changes.value).length > 0);

const notes = computed(() => [
    ...(jav.value.video ? [] : ['It has no video yet.']),
    ...(jav.value.poster ? [] : ['It has no cover yet.']),
    ...jav.value.warnings,
]);

function reset() {
    form.value = valuesOf(jav.value);
    error.value = '';
}

async function save() {
    if (saving.value || !changed.value) return;
    saving.value = true;
    saved.value = false;
    error.value = '';
    try {
        const { Response } = await $fetch(endpoint, { method: 'PATCH', body: changes.value });
        jav.value = Response;
        reset();
        saved.value = true;
    } catch (e) {
        if (e?.statusCode === 401) error.value = 'Your session is over. Log in again in another tab and save.';
        else if (e?.statusCode === 400) error.value = `${e.data?.message ?? 'Some value is not right'}.`;
        else if (e?.statusCode === 404) error.value = 'This video no longer exists.';
        else error.value = 'It could not be saved. Please try again.';
    } finally {
        saving.value = false;
    }
}

// Back to the list as it was, with its search and filters.
const back = ref('/admin/javs');
onMounted(() => {
    const previous = window.history.state?.back;
    if (typeof previous === 'string' && /^\/admin\/javs(\?|$)/.test(previous)) back.value = previous;
    window.addEventListener('beforeunload', warnUnsaved);
});
onBeforeUnmount(() => window.removeEventListener('beforeunload', warnUnsaved));

function warnUnsaved(event) {
    if (changed.value) event.preventDefault();
}
onBeforeRouteLeave(() => !changed.value || window.confirm('Leave without saving the changes?'));
</script>

<style scoped lang="scss">
.jav-edit__back {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    margin-bottom: var(--space-3);
    color: var(--color-text-secondary);

    &:hover {
        color: var(--color-text);
    }
}

.jav-edit__columns {
    display: grid;
    gap: var(--space-6);
    align-items: start;

    @media (min-width: 768px) {
        grid-template-columns: minmax(200px, 360px) minmax(0, 640px);
    }
}

.jav-edit__form {
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
}

.jav-edit__form :deep(input[type='date']) {
    max-width: 200px;
    color-scheme: dark;
}

.jav-edit__notes {
    display: flex;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-card);
    background: var(--color-warning-subtle);
    color: var(--color-warning);

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
        overflow-wrap: anywhere;
    }
}

.jav-edit__hint {
    color: var(--color-text-secondary);
}

.jav-edit__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
}

.jav-edit__result {
    margin: 0;
    color: var(--color-success);

    &.is-error {
        color: var(--color-error);
    }
}
</style>
