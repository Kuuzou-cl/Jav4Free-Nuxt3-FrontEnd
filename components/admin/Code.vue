<template>
    <div class="admin-code">
        <div class="admin-code__bar">
            <span class="admin-code__lines">{{ lines }} lines</span>
            <UiButton size="sm" variant="ghost" @click="copy">
                <template #icon="{ size }"><Check v-if="copied" :size="size" /><Copy v-else :size="size" /></template>
                {{ copied ? 'Copied' : 'Copy' }}
            </UiButton>
        </div>
        <!-- It scrolls sideways: the focus lets the keyboard do it too. -->
        <div class="admin-code__scroll" tabindex="0" role="region" :aria-label="`Code of ${name}`">
            <pre class="admin-code__numbers" aria-hidden="true">{{ numbers }}</pre>
            <!-- highlight.js escapes the code. -->
            <pre class="admin-code__text"><code v-html="html" /></pre>
        </div>
    </div>
</template>

<script setup>
import { Check, Copy } from '@lucide/vue';
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import javascript from 'highlight.js/lib/languages/javascript';

// The code of a file, coloured and with its line numbers. Without extension it is a shell script.
const props = defineProps({
    name: { type: String, required: true },
    code: { type: String, required: true },
});

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('javascript', javascript);

const code = computed(() => props.code.replace(/\r\n/g, '\n').trimEnd());
const html = computed(() => hljs.highlight(code.value, { language: props.name.endsWith('.js') ? 'javascript' : 'bash' }).value);
const lines = computed(() => code.value.split('\n').length);
const numbers = computed(() => Array.from({ length: lines.value }, (_, index) => index + 1).join('\n'));

const copied = ref(false);
let timer;
async function copy() {
    try {
        await navigator.clipboard.writeText(code.value);
    } catch {
        return; // not allowed: it can still be selected
    }
    copied.value = true;
    clearTimeout(timer);
    timer = setTimeout(() => { copied.value = false; }, 2000);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped lang="scss">
.admin-code__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-1) var(--space-2) var(--space-1) var(--space-4);
    border-bottom: 1px solid var(--color-border);
}

.admin-code__lines {
    color: var(--color-text-secondary);
    font-size: var(--font-size-xs);
}

.admin-code__scroll {
    display: flex;
    overflow-x: auto;
    background: var(--color-bg);
}

.admin-code__numbers,
.admin-code__text {
    margin: 0;
    padding: var(--space-4);
    overflow: visible;
    font-size: var(--font-size-sm);
    line-height: 1.6;
    tab-size: 2;
}

.admin-code__numbers {
    position: sticky;
    left: 0;
    flex: none;
    padding-right: var(--space-3);
    border-right: 1px solid var(--color-border);
    background: var(--color-bg);
    color: var(--color-text-disabled);
    text-align: right;
    user-select: none;
}

.admin-code__text code {
    color: var(--color-text);
    font-size: inherit;

    :deep(.hljs-comment) {
        color: var(--color-text-secondary);
    }

    :deep(:is(.hljs-keyword, .hljs-built_in, .hljs-literal)) {
        color: var(--color-primary-light);
    }

    :deep(:is(.hljs-string, .hljs-regexp)) {
        color: var(--color-success);
    }

    :deep(:is(.hljs-number, .hljs-variable)) {
        color: var(--color-warning);
    }

    :deep(.hljs-subst) {
        color: var(--color-text);
    }

    :deep(.hljs-title) {
        font-weight: var(--font-weight-semibold);
    }
}
</style>
