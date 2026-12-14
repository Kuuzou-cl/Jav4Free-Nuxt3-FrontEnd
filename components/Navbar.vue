<template>
    <header class="app-navbar" @keydown.esc="closePanels">
        <div class="app-navbar__inner">
            <UiIconButton
                class="app-navbar__menu-toggle"
                :label="menuOpen ? 'Close menu' : 'Open menu'"
                aria-controls="mobile-nav"
                :aria-expanded="String(menuOpen)"
                @click="toggleMenu"
            >
                <X v-if="menuOpen" :size="20" />
                <Menu v-else :size="20" />
            </UiIconButton>

            <AppLogo />

            <nav class="app-navbar__nav" aria-label="Main">
                <NuxtLink
                    v-for="link in links"
                    :key="link.to"
                    :to="link.to"
                    class="app-navbar__link"
                    :class="{ 'is-active': isActive(link) }"
                    :aria-current="isActive(link) ? 'page' : undefined"
                >
                    {{ link.label }}
                </NuxtLink>
            </nav>

            <div class="app-navbar__search">
                <SearchBar />
            </div>

            <div class="app-navbar__actions">
                <UiIconButton
                    class="app-navbar__search-toggle"
                    :label="searchOpen ? 'Close search' : 'Search'"
                    aria-controls="mobile-search"
                    :aria-expanded="String(searchOpen)"
                    @click="toggleSearch"
                >
                    <X v-if="searchOpen" :size="20" />
                    <Search v-else :size="20" />
                </UiIconButton>

                <div v-if="isLoggedIn" class="dropdown">
                    <UiIconButton
                        label="Account menu"
                        variant="secondary"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        <CircleUserRound :size="20" />
                    </UiIconButton>
                    <ul class="dropdown-menu dropdown-menu-end app-navbar__menu">
                        <li v-if="email" class="app-navbar__menu-email">{{ email }}</li>
                        <li>
                            <NuxtLink class="dropdown-item" to="/favorites/1"><Heart :size="16" /> Favorites</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink class="dropdown-item" to="/history/1"><ClockArrowLeft :size="16" /> History</NuxtLink>
                        </li>
                        <li v-if="isAdmin">
                            <NuxtLink class="dropdown-item" to="/dashboard"><LayoutDashboard :size="16" /> Dashboard</NuxtLink>
                        </li>
                        <li><hr class="dropdown-divider"></li>
                        <li>
                            <button type="button" class="dropdown-item" @click="logOut"><LogOut :size="16" /> Log out</button>
                        </li>
                    </ul>
                </div>
                <template v-else>
                    <UiButton class="app-navbar__login" variant="primary" data-bs-toggle="modal" data-bs-target="#login-modal">
                        Log in
                    </UiButton>
                    <UiIconButton
                        class="app-navbar__login-icon"
                        label="Log in"
                        variant="secondary"
                        data-bs-toggle="modal"
                        data-bs-target="#login-modal"
                    >
                        <LogIn :size="20" />
                    </UiIconButton>
                </template>
            </div>
        </div>

        <div v-show="searchOpen" id="mobile-search" class="app-navbar__mobile-search">
            <SearchBar ref="mobileSearch" @submitted="closePanels" />
        </div>

        <nav v-show="menuOpen" id="mobile-nav" class="app-navbar__mobile-nav" aria-label="Main">
            <NuxtLink
                v-for="link in links"
                :key="link.to"
                :to="link.to"
                class="app-navbar__mobile-link"
                :class="{ 'is-active': isActive(link) }"
                :aria-current="isActive(link) ? 'page' : undefined"
            >
                <component :is="link.icon" :size="20" />
                {{ link.label }}
            </NuxtLink>
        </nav>
    </header>
</template>

<script setup>
import {
    CircleUserRound, ClockArrowLeft, Film, Flame, Heart, LayoutDashboard,
    LogIn, LogOut, Menu, Search, Tags, UserRound, X,
} from '@lucide/vue';

const route = useRoute();
const { isLoggedIn, isAdmin, email, logOut } = await useAuthUser();

const links = computed(() => [
    { label: 'JAVs', to: '/javs/1/Latest J4F Added', match: '/javs', icon: Film },
    { label: 'Weekly top', to: '/weekly-top/1', match: '/weekly-top', icon: Flame },
    { label: 'Categories', to: '/categories', match: '/categories', icon: Tags },
    { label: 'AV Idol', to: '/av-idol/1', match: '/av-idol', icon: UserRound },
    ...(isLoggedIn.value ? [{ label: 'Favorites', to: '/favorites/1', match: '/favorites', icon: Heart }] : []),
    { label: 'History', to: '/history/1', match: '/history', icon: ClockArrowLeft },
]);

const isActive = (link) => route.path.startsWith(link.match);

const menuOpen = ref(false);
const searchOpen = ref(false);
const mobileSearch = ref(null);

const toggleMenu = () => {
    menuOpen.value = !menuOpen.value;
    if (menuOpen.value) searchOpen.value = false;
};

const toggleSearch = async () => {
    searchOpen.value = !searchOpen.value;
    if (searchOpen.value) {
        menuOpen.value = false;
        await nextTick();
        mobileSearch.value?.focus();
    }
};

const closePanels = () => {
    menuOpen.value = false;
    searchOpen.value = false;
};

watch(() => route.fullPath, closePanels);
</script>

<style scoped lang="scss">
.app-navbar {
    position: sticky;
    top: 0;
    z-index: var(--z-navbar);
    border-bottom: 1px solid var(--color-border);
    background: var(--color-bg);
}

.app-navbar__inner {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    max-width: var(--content-max-width);
    height: var(--navbar-height);
    margin: 0 auto;
    padding: 0 var(--content-padding);
}

// Primary navigation: inline from 1024px, a disclosure panel below.
.app-navbar__nav {
    display: none;
    gap: var(--space-1);
    margin-left: var(--space-4);
}

.app-navbar__link {
    display: inline-flex;
    align-items: center;
    height: var(--control-height-sm);
    padding: 0 var(--space-3);
    border-radius: var(--radius-button);
    color: var(--color-text-secondary);
    font-weight: var(--font-weight-medium);
    white-space: nowrap;
    transition:
        background-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }

    &.is-active {
        color: var(--color-text);
        background: var(--color-surface-elevated);
    }
}

// Search: inline from 768px, a toggled row below.
.app-navbar__search {
    display: none;
    flex: 1;
    max-width: 420px;
    margin-left: auto;
}

.app-navbar__actions {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-left: auto;
}

.app-navbar__login {
    display: none;
}

.app-navbar__menu {
    min-width: 220px;

    .dropdown-item {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        border-radius: var(--radius-sm);
    }
}

.app-navbar__menu-email {
    padding: var(--space-2) var(--space-3);
    overflow: hidden;
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    text-overflow: ellipsis;
    white-space: nowrap;
}

.app-navbar__mobile-search {
    padding: 0 var(--content-padding) var(--space-3);
}

.app-navbar__mobile-nav {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    padding: var(--space-2) var(--content-padding) var(--space-4);
    border-top: 1px solid var(--color-border);
}

.app-navbar__mobile-link {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    height: 44px;
    padding: 0 var(--space-3);
    border-radius: var(--radius-button);
    color: var(--color-text-secondary);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-medium);

    &:hover,
    &.is-active {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }
}

@media (min-width: 576px) {
    .app-navbar__login {
        display: inline-flex;
    }

    .app-navbar__login-icon {
        display: none;
    }
}

@media (min-width: 768px) {
    .app-navbar__search {
        display: block;
    }

    .app-navbar__search-toggle,
    .app-navbar__mobile-search {
        display: none !important;
    }

    .app-navbar__actions {
        margin-left: 0;
    }
}

@media (min-width: 1024px) {
    .app-navbar__nav {
        display: flex;
    }

    .app-navbar__menu-toggle,
    .app-navbar__mobile-nav {
        display: none !important;
    }
}
</style>
