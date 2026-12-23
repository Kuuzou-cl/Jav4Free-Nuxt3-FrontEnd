<template>
    <div>
    <AgeGate v-if="ageGate.required.value" @confirm="confirmAge" @leave="visitEvent('age-leave')" />
    <div class="app-shell" :inert="ageGate.required.value">
        <a href="#main" class="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" class="app-shell__main" tabindex="-1">
            <slot />
        </main>
        <Footer />
    </div>
    </div>
</template>

<script setup>
// Until the visitor says to be an adult, the page is covered and cannot be used.
const ageGate = useAgeGate();
const visitEvent = useVisitEvent();

async function confirmAge() {
    ageGate.confirm();
    visitEvent('age-accept');
    await nextTick();
    document.getElementById('main')?.focus();
}
</script>

<style scoped lang="scss">
.app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.app-shell__main {
    flex: 1;

    &:focus {
        outline: none;
    }
}
</style>
