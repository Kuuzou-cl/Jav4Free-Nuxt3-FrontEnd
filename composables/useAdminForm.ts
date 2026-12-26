export type AdminList = 'javs' | 'categories' | 'idols';
export type AdminRow = Record<string, any>;

interface Options<T> {
    list: AdminList;
    valuesOf: (row: AdminRow) => T;                // the values of the form from the saved item
    changesOf: (form: T, before: T) => AdminRow;   // what is different, as the API takes it
    send: (changes: AdminRow) => Promise<{ Response: AdminRow }>;
}

/** Form of the admin area (AdminItemForm): what has changed, saving it and not losing it. */
export function useAdminForm<T extends object>({ list, valuesOf, changesOf, send }: Options<T>) {
    const saved = shallowRef<AdminRow>({});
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

    /** The item as it is now in the database. */
    function load(row: AdminRow) {
        saved.value = row;
        reset();
    }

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
            load((await send(changes.value)).Response);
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

    return { saved, form, changed, saving, justSaved, error, back, load, reset, save };
}
