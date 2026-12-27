<template>
    <div class="script-info">
        <p v-if="script.description" class="script-info__description">{{ script.description }}</p>
        <p v-if="script.lastRun" class="script-info__run" :class="`is-${script.lastRun.result}`">
            <component :is="RESULTS[script.lastRun.result].icon" :size="16" />
            <span :title="script.lastRun.startedAt">{{ RESULTS[script.lastRun.result].label }}, started {{ timeAgo(script.lastRun.secondsAgo) }}</span>
        </p>
        <p v-else class="script-info__run"><CircleHelp :size="16" /> Last run unknown</p>
        <p v-if="script.lastRun?.error" class="script-info__error">{{ script.lastRun.error }}</p>
        <dl class="script-info__details">
            <dt>Path</dt>
            <dd><code>{{ script.path }}{{ script.args ? ` ${script.args}` : '' }}</code></dd>
            <template v-if="script.command">
                <dt>Command</dt>
                <dd><code>{{ script.folder ? `cd ${script.folder} && ` : '' }}{{ script.command }}</code></dd>
            </template>
        </dl>
    </div>
</template>

<script setup>
import { CircleCheck, CircleHelp, CircleX, LoaderCircle } from '@lucide/vue';

// What is known of a scheduled script: what it does, its last run and how to run it by hand.
defineProps({
    script: { type: Object, required: true },
});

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
</script>

<style scoped lang="scss">
.script-info {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 0;
}

.script-info__description {
    margin: 0;
    color: var(--color-text-secondary);
}

.script-info__run {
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

.script-info__error {
    margin: 0;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    background: var(--color-error-subtle);
    font-size: var(--font-size-sm);
    overflow-wrap: anywhere;
}

.script-info__details {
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
