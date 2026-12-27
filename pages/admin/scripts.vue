<template>
    <div class="page">
        <UiSectionHeader :level="1" title="Scripts" subtitle="What the server runs by itself, and how to run it by hand on the VPS." />
        <ul class="scripts">
            <li v-for="script in scripts" :key="script.name" class="scripts__card">
                <div class="scripts__header">
                    <h2 class="scripts__name">{{ script.name }}</h2>
                    <span class="scripts__schedule"><Clock :size="14" /> {{ script.schedule }}</span>
                </div>
                <p v-if="script.description" class="scripts__description">{{ script.description }}</p>
                <p v-if="script.lastRun" class="scripts__run" :class="`is-${script.lastRun.result}`">
                    <component :is="RESULTS[script.lastRun.result].icon" :size="16" />
                    <span :title="script.lastRun.startedAt">{{ RESULTS[script.lastRun.result].label }}, started {{ timeAgo(script.lastRun.secondsAgo) }}</span>
                </p>
                <p v-else class="scripts__run"><CircleHelp :size="16" /> Last run unknown</p>
                <p v-if="script.lastRun?.error" class="scripts__error">{{ script.lastRun.error }}</p>
                <dl class="scripts__details">
                    <dt>Path</dt>
                    <dd><code>{{ script.path }}</code></dd>
                    <template v-if="script.command">
                        <dt>Command</dt>
                        <dd><code>{{ script.folder ? `cd ${script.folder} && ` : '' }}{{ script.command }}</code></dd>
                    </template>
                </dl>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { CircleCheck, CircleHelp, CircleX, Clock, LoaderCircle } from '@lucide/vue';

definePageMeta({ layout: 'admin', ageGate: false, middleware: 'admin' });
usePageSeo({ title: 'Admin: Scripts', description: 'Administration of Jav4Free.', path: '/admin/scripts', index: false });

const RESULTS = {
    ok: { label: 'Finished well', icon: CircleCheck },
    failed: { label: 'Failed', icon: CircleX },
    running: { label: 'Running', icon: LoaderCircle },
};

/** From the seconds that the API gives, so that the server and the browser write the same. */
function timeAgo(seconds) {
    const units = [[86400, 'day'], [3600, 'hour'], [60, 'minute']];
    const [size, name] = units.find(([size]) => seconds >= size) ?? [];
    if (!size) return 'less than a minute ago';
    const count = Math.floor(seconds / size);
    return `${count} ${name}${count === 1 ? '' : 's'} ago`;
}

const scripts = await useListFetch('/admin/scripts', {});
</script>

<style scoped lang="scss">
.scripts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 460px), 1fr));
    gap: var(--grid-gap);
    margin: 0;
    padding: 0;
    list-style: none;
}

.scripts__card {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 0;
    padding: var(--space-5);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.scripts__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
}

.scripts__name {
    margin: 0;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
}

.scripts__schedule {
    display: inline-flex;
    align-items: center;
    gap: var(--space-1);
    padding: 2px var(--space-2);
    border-radius: var(--radius-pill);
    background: var(--color-primary-subtle);
    color: var(--color-primary-light);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
}

.scripts__description {
    margin: 0;
    color: var(--color-text-secondary);
}

.scripts__run {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);

    &.is-ok {
        color: var(--color-success);
    }

    &.is-failed {
        color: var(--color-error);
    }

    &.is-running {
        color: var(--color-primary-light);
    }
}

.scripts__error {
    margin: 0;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    background: var(--color-error-subtle);
    font-size: var(--font-size-sm);
    overflow-wrap: anywhere;
}

.scripts__details {
    margin: auto 0 0;

    dt {
        color: var(--color-text-secondary);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-medium);
    }

    dd {
        margin: var(--space-1) 0 0;
    }

    dd + dt {
        margin-top: var(--space-3);
    }

    code {
        display: block;
        padding: var(--space-2) var(--space-3);
        border-radius: var(--radius-sm);
        background: var(--color-bg);
        color: var(--color-text);
        font-size: var(--font-size-sm);
        overflow-wrap: anywhere;
    }
}
</style>
