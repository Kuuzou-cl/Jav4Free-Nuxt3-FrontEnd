<template>
    <div class="admin-shell">
        <a href="#main" class="skip-link">Skip to content</a>
        <header class="admin-side">
            <NuxtLink to="/admin" class="admin-side__home" :aria-current="route.path === '/admin' ? 'page' : undefined">
                Jav<span class="admin-side__accent">4</span>Free <span class="admin-side__tag">Admin</span>
            </NuxtLink>
            <nav class="admin-side__nav" aria-label="Admin">
                <NuxtLink
                    v-for="link in LINKS"
                    :key="link.to"
                    :to="link.to"
                    class="admin-side__link"
                    :class="{ 'is-active': isActive(link) }"
                    :aria-current="isActive(link) ? 'page' : undefined"
                >
                    <component :is="link.icon" :size="18" />
                    {{ link.label }}
                </NuxtLink>
            </nav>
            <div class="admin-side__actions">
                <NuxtLink to="/" class="admin-side__link" title="View site">
                    <ExternalLink :size="18" />
                    <span class="admin-side__action-label">View site</span>
                </NuxtLink>
                <button type="button" class="admin-side__link" title="Log out" :disabled="leaving" @click="logOut">
                    <LogOut :size="18" />
                    <span class="admin-side__action-label">Log out</span>
                </button>
            </div>
        </header>
        <main id="main" class="admin-shell__main" tabindex="-1">
            <slot />
        </main>
    </div>
</template>

<script setup>
import { Bot, ExternalLink, Film, LogOut, Tags, UserRound } from '@lucide/vue';

const LINKS = [
    { label: 'JAVs', to: '/admin/javs', icon: Film },
    { label: 'Categories', to: '/admin/categories', icon: Tags },
    { label: 'Idols', to: '/admin/idols', icon: UserRound },
    { label: 'Scripts', to: '/admin/scripts', icon: Bot },
];

const route = useRoute();
const isActive = (link) => route.path === link.to || route.path.startsWith(`${link.to}/`);
const leaving = ref(false);

async function logOut() {
    leaving.value = true;
    try {
        await $fetch('/api/admin/session', { method: 'DELETE' });
        await navigateTo('/', { replace: true });
    } finally {
        leaving.value = false;
    }
}
</script>

<style scoped lang="scss">
// Below 1024px the menu is a bar on top: name and actions, and the links under them.
.admin-side {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-3) var(--content-padding);
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface);
}

.admin-side__home {
    color: var(--color-text);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-bold);
    letter-spacing: -0.02em;
    white-space: nowrap;
}

.admin-side__accent {
    color: var(--color-primary-light);
}

.admin-side__tag {
    margin-left: var(--space-1);
    color: var(--color-text-secondary);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    letter-spacing: 0;
}

.admin-side__nav {
    display: flex;
    grid-row: 2;
    grid-column: 1 / -1;
    gap: var(--space-1);
}

.admin-side__actions {
    display: flex;
    gap: var(--space-1);
}

.admin-side__link {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    height: var(--control-height);
    padding: 0 var(--space-3);
    border: 0;
    border-radius: var(--radius-button);
    background: transparent;
    color: var(--color-text-secondary);
    font: inherit;
    font-weight: var(--font-weight-medium);
    white-space: nowrap;
    cursor: pointer;
    transition:
        background-color var(--duration-fast) var(--ease),
        color var(--duration-fast) var(--ease);

    &:hover {
        background: var(--color-surface-elevated);
        color: var(--color-text);
    }

    &.is-active {
        background: var(--color-primary-subtle);
        color: var(--color-primary-light);
    }
}

.admin-shell__main:focus {
    outline: none;
}

@media (max-width: 1023.98px) {
    .admin-side__link {
        gap: var(--space-2);
    }

    // The four links fit in a phone without their icons.
    @media (max-width: 479.98px) {
        .admin-side__nav .lucide {
            display: none;
        }
    }

    // Only the icon is seen; the name stays for screen readers.
    .admin-side__action-label {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
    }
}

@media (min-width: 1024px) {
    .admin-shell {
        display: grid;
        grid-template-columns: 224px minmax(0, 1fr);
        min-height: 100vh;
    }

    .admin-side {
        position: sticky;
        top: 0;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: var(--space-6);
        height: 100vh;
        padding: var(--space-5) var(--space-3) var(--space-3);
        border-right: 1px solid var(--color-border);
        border-bottom: 0;
    }

    .admin-side__home {
        padding: 0 var(--space-3);
    }

    .admin-side__nav,
    .admin-side__actions {
        flex-direction: column;
    }

    .admin-side__actions {
        margin-top: auto;
    }
}
</style>
