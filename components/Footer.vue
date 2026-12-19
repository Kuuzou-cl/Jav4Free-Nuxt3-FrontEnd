<template>
    <footer class="app-footer">
        <div class="app-footer__inner">
            <div class="app-footer__brand">
                <AppLogo />
                <p class="app-footer__copy">© {{ year }} JAV4Free.watch</p>
            </div>
            <nav class="app-footer__nav" aria-label="Footer">
                <NuxtLink :to="javsPath()">JAVs</NuxtLink>
                <NuxtLink to="/weekly-top/1">Weekly top</NuxtLink>
                <NuxtLink to="/categories">Categories</NuxtLink>
                <NuxtLink to="/av-idol/1">AV Idol</NuxtLink>
                <NuxtLink to="/history/1">History</NuxtLink>
            </nav>
            <div class="app-footer__legal">
                <p class="app-footer__copy">Adults only (18+).</p>
                <nav class="app-footer__nav" aria-label="Legal">
                    <NuxtLink to="/terms">Terms</NuxtLink>
                    <NuxtLink to="/privacy">Privacy</NuxtLink>
                    <NuxtLink to="/content-removal">Content removal</NuxtLink>
                    <NuxtLink to="/contact">Contact</NuxtLink>
                </nav>
            </div>
        </div>
    </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped lang="scss">
.app-footer {
    margin-top: var(--space-12);
    border-top: 1px solid var(--color-border);
}

.app-footer__inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    max-width: var(--content-max-width);
    margin: 0 auto;
    padding: var(--space-6) var(--content-padding);
}

.app-footer__brand {
    display: flex;
    align-items: center;
    gap: var(--space-4);
}

.app-footer__legal {
    display: flex;
    flex-basis: 100%;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
    padding-top: var(--space-4);
    border-top: 1px solid var(--color-border);
}

.app-footer__copy {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
}

.app-footer__nav {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-1) var(--space-4);

    a {
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);

        &:hover {
            color: var(--color-text);
        }
    }
}
</style>
