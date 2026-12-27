<template>
    <div class="script-run">
        <UiButton size="sm" :loading="running" :aria-label="running ? `${name} is running` : `Run ${name} now`" @click="emit('run')">
            <template #icon="{ size }"><Play :size="size" /></template>
            {{ running ? 'Running' : 'Run now' }}
        </UiButton>
        <p v-if="error" class="script-run__error" role="alert">{{ error }}</p>
    </div>
</template>

<script setup>
import { Play } from '@lucide/vue';

// Button to start a scheduled script now (see useScriptRuns).
defineProps({
    name: { type: String, required: true },
    running: { type: Boolean, default: false },
    error: { type: String, default: '' },
});
const emit = defineEmits(['run']);
</script>

<style scoped lang="scss">
.script-run {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
}

.script-run__error {
    margin: 0;
    color: var(--color-error);
    font-size: var(--font-size-sm);
}
</style>
