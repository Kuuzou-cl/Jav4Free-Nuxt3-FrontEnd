<template>
    <div class="admin-shell" :class="{ 'is-collapsed': collapsed }">
        <a href="#main" class="skip-link">Skip to content</a>
        <SideBar v-model:collapsed="collapsed" :open="drawerOpen" @close="closeDrawer" />
        <div v-if="drawerOpen" class="admin-shell__scrim" aria-hidden="true" @click="closeDrawer" />

        <div class="admin-shell__body">
            <header class="admin-topbar">
                <UiIconButton
                    ref="menuButton"
                    label="Open menu"
                    aria-controls="admin-sidebar"
                    :aria-expanded="String(drawerOpen)"
                    @click="openDrawer"
                >
                    <Menu :size="20" />
                </UiIconButton>
                <span class="admin-topbar__title">Dashboard</span>
            </header>
            <main id="main" class="admin-content" tabindex="-1">
                <slot />
            </main>
        </div>
    </div>
</template>

<script setup>
import { Menu } from '@lucide/vue';

// Desktop collapse state persists in a cookie so the server renders it too.
const collapsedCookie = useCookie('admin-sidebar-collapsed', { default: () => false, maxAge: 60 * 60 * 24 * 365 });
const collapsed = computed({
    get: () => !!collapsedCookie.value,
    set: (value) => { collapsedCookie.value = value; },
});

const drawerOpen = ref(false);
const menuButton = ref(null);
const route = useRoute();

const openDrawer = async () => {
    drawerOpen.value = true;
    await nextTick();
    document.querySelector('#admin-sidebar a')?.focus();
};

const closeDrawer = () => {
    if (!drawerOpen.value) return;
    drawerOpen.value = false;
    menuButton.value?.$el?.focus();
};

watch(() => route.fullPath, () => { drawerOpen.value = false; });
</script>

<style scoped lang="scss">
.admin-shell__body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    transition: padding-left var(--duration-base) var(--ease);

    @media (min-width: 1024px) {
        padding-left: var(--sidebar-width);

        .is-collapsed & {
            padding-left: var(--sidebar-width-collapsed);
        }
    }
}

.admin-shell__scrim {
    position: fixed;
    inset: 0;
    z-index: calc(var(--z-drawer) - 1);
    background: var(--color-scrim);

    @media (min-width: 1024px) {
        display: none;
    }
}

.admin-topbar {
    position: sticky;
    top: 0;
    z-index: var(--z-navbar);
    display: flex;
    align-items: center;
    gap: var(--space-3);
    height: var(--navbar-height);
    padding: 0 var(--content-padding);
    border-bottom: 1px solid var(--color-border);
    background: var(--color-bg);

    @media (min-width: 1024px) {
        display: none;
    }
}

.admin-topbar__title {
    font-weight: var(--font-weight-semibold);
}

.admin-content {
    flex: 1;
    width: 100%;
    max-width: 1280px;
    padding: var(--space-6) var(--content-padding) var(--space-12);

    &:focus {
        outline: none;
    }
}
</style>
