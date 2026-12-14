<template>
    <div class="app-shell">
        <a href="#main" class="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" class="app-shell__main" tabindex="-1">
            <slot />
        </main>
        <Footer />
        <ModalLogin />
    </div>
</template>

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
