type Row = Record<string, any>;

/**
 * Form of one item of the admin area, the one of the `id` of the address. `valuesOf` gives the
 * values of the form from the saved item, and `changesOf` what is different between two of them,
 * as the API takes it. Only that is sent: a scheduled script may have filled in the rest.
 */
export async function useAdminItem<T extends object>(
    list: 'javs' | 'categories' | 'idols',
    valuesOf: (row: Row) => T,
    changesOf: (form: T, before: T) => Row,
) {
    const endpoint = `/api/admin/${list}/${encodeURIComponent(String(useRoute().params.id))}`;
    const saved = shallowRef<Row>({});
    const form = ref<T>({} as T) as Ref<T>;
    const saving = ref(false);
    const justSaved = ref(false);
    const error = ref('');
    const changes = computed(() => changesOf(form.value, valuesOf(saved.value)));
    const changed = computed(() => Object.keys(changes.value).length > 0);

    function warnUnsaved(event: BeforeUnloadEvent) {
        if (changed.value) event.preventDefault();
    }

    // Back to the list as it was, with its search and filters.
    const back = ref(`/admin/${list}`);
    onMounted(() => {
        const previous = window.history.state?.back;
        if (typeof previous === 'string' && previous.split('?')[0] === back.value) back.value = previous;
        window.addEventListener('beforeunload', warnUnsaved);
    });
    onBeforeUnmount(() => window.removeEventListener('beforeunload', warnUnsaved));
    onBeforeRouteLeave(() => !changed.value || window.confirm('Leave without saving the changes?'));

    function reset() {
        form.value = valuesOf(saved.value);
        error.value = '';
    }

    async function save() {
        if (saving.value || !changed.value) return;
        saving.value = true;
        justSaved.value = false;
        error.value = '';
        try {
            const { Response } = await $fetch<{ Response: Row }>(endpoint, { method: 'PATCH', body: changes.value });
            saved.value = Response;
            reset();
            justSaved.value = true;
        } catch (e) {
            const { statusCode, data } = e as { statusCode?: number, data?: { message?: string } };
            if (statusCode === 401) error.value = 'Your session is over. Log in again in another tab and save.';
            else if (statusCode === 400 || statusCode === 409) error.value = `${data?.message ?? 'Some value is not right'}.`;
            else if (statusCode === 404) error.value = 'It no longer exists.';
            else error.value = 'It could not be saved. Please try again.';
        } finally {
            saving.value = false;
        }
    }

    const { data, error: loadError } = await useFetch<{ Response: Row }>(endpoint);
    if (loadError.value) throw loadError.value.statusCode === 404 ? deadEndError() : loadFailedError();
    saved.value = data.value!.Response;
    reset();

    return { saved, form, changed, saving, justSaved, error, back, reset, save };
}
