import type { ShallowRef } from 'vue';

export interface Script {
    id: string;
    lastRun: { result: 'ok' | 'failed' | 'running' } | null;
}

const CHECK_EVERY = 5000;

/**
 * Starts the scheduled scripts of a page of the admin area, and keeps `scripts` up to date while
 * any of them is running, also if it was the server that started it.
 */
export function useScriptRuns(scripts: ShallowRef<Script[]>) {
    const starting = ref(new Set<string>());
    const errors = ref<Record<string, string>>({});
    const isRunning = ({ id, lastRun }: Script) => starting.value.has(id) || lastRun?.result === 'running';

    // What is not in the new ones, such as the code, stays.
    function update(fresh: Script[]) {
        const byId = new Map(fresh.map((script) => [script.id, script]));
        scripts.value = scripts.value.map((script) => ({ ...script, ...byId.get(script.id) }));
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let open = false; // the page

    function schedule() {
        clearTimeout(timer);
        if (open && scripts.value.some(({ lastRun }) => lastRun?.result === 'running')) timer = setTimeout(check, CHECK_EVERY);
    }

    async function check() {
        try {
            update((await $fetch<{ Response: Script[] }>('/api/admin/scripts')).Response);
        } catch (error) {
            if ((error as { statusCode?: number }).statusCode === 401) return; // the session is over
        }
        schedule();
    }

    async function run(script: Script) {
        const { id } = script;
        if (isRunning(script)) return;
        starting.value.add(id);
        errors.value[id] = '';
        try {
            update([(await $fetch<{ Response: Script }>(`/api/admin/scripts/${id}/run`, { method: 'POST' })).Response]);
        } catch (error) {
            const { statusCode } = error as { statusCode?: number };
            // The hours of the script came meanwhile: show it running.
            if (statusCode === 409) await check();
            else errors.value[id] = statusCode === 401 ? 'Your session is over. Log in again.' : 'It could not be started. Try again in a moment.';
        } finally {
            starting.value.delete(id);
        }
        schedule();
    }

    onMounted(() => {
        open = true;
        schedule();
    });
    onBeforeUnmount(() => {
        open = false;
        clearTimeout(timer);
    });

    return { run, isRunning, errors };
}
