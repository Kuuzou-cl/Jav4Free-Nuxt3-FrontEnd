// Counts a view of a video when a person opens it: from the browser and once the age notice is
// accepted, never from a crawler, and once a day per browser, which leaves out reloads.
const KEY = 'views';
const ONE_DAY = 24 * 60 * 60 * 1000;

/** Notes the view in the browser. Returns whether it is new. */
function isNewView(id: number): boolean {
    try {
        const now = Date.now();
        const stored = Object.entries<number>(JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {});
        const recent = Object.fromEntries(stored.filter(([, time]) => now - time < ONE_DAY));
        if (recent[id]) return false;
        localStorage.setItem(KEY, JSON.stringify({ ...recent, [id]: now }));
    } catch {
        // No storage (blocked or full) or unreadable: count it.
    }
    return true;
}

export function useViewCount(id: number) {
    const ageGate = useAgeGate();
    const { apiBase } = useRuntimeConfig().public;

    onMounted(() => {
        watch(ageGate.required, (required) => {
            if (required || ageGate.crawler.value || !isNewView(id)) return;
            // The video plays all the same if this fails.
            $fetch(`${apiBase}/javs/addview`, { method: 'POST', body: { id } }).catch(() => {});
        }, { immediate: true });
    });
}
