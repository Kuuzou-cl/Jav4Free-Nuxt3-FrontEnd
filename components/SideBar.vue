<template>
    <aside
        id="admin-sidebar"
        class="admin-sidebar"
        :class="{ 'is-collapsed': collapsed, 'is-open': open }"
        aria-label="Dashboard"
        @keydown.esc="$emit('close')"
    >
        <div class="admin-sidebar__header">
            <NuxtLink to="/dashboard" class="admin-sidebar__brand" :title="collapsed ? 'Dashboard' : undefined">
                <LayoutDashboard :size="20" />
                <span class="admin-sidebar__label">Dashboard</span>
            </NuxtLink>
            <UiIconButton class="admin-sidebar__close" label="Close menu" size="sm" @click="$emit('close')">
                <X :size="18" />
            </UiIconButton>
        </div>

        <nav class="admin-sidebar__nav" aria-label="Dashboard sections">
            <div v-for="group in groups" :key="group.title" class="admin-sidebar__group">
                <p v-if="group.title" class="admin-sidebar__heading">
                    <span class="admin-sidebar__label">{{ group.title }}</span>
                </p>
                <ul>
                    <li v-for="item in group.items" :key="item.to">
                        <NuxtLink
                            :to="item.to"
                            class="admin-sidebar__link"
                            :class="{ 'is-active': isActive(item) }"
                            :aria-current="isActive(item) ? 'page' : undefined"
                            :title="collapsed ? item.label : undefined"
                        >
                            <component :is="item.icon" :size="20" />
                            <span class="admin-sidebar__label">{{ item.label }}</span>
                        </NuxtLink>
                    </li>
                </ul>
            </div>
        </nav>

        <div class="admin-sidebar__footer">
            <button
                type="button"
                class="admin-sidebar__link admin-sidebar__collapse"
                :aria-expanded="String(!collapsed)"
                aria-controls="admin-sidebar"
                :title="collapsed ? 'Expand sidebar' : undefined"
                @click="$emit('update:collapsed', !collapsed)"
            >
                <PanelLeftOpen v-if="collapsed" :size="20" />
                <PanelLeftClose v-else :size="20" />
                <span class="admin-sidebar__label">Collapse</span>
            </button>
            <button type="button" class="admin-sidebar__link" :title="collapsed ? 'Log out' : undefined" @click="logOut()">
                <LogOut :size="20" />
                <span class="admin-sidebar__label">Log out</span>
            </button>
        </div>
    </aside>
</template>

<script setup>
import {
    ArrowLeft, Film, ImagePlus, LayoutDashboard, LogOut, PanelLeftClose,
    PanelLeftOpen, SquarePlus, Tags, UserRound, X,
} from '@lucide/vue';

defineProps({
    collapsed: { type: Boolean, default: false }, // desktop: 72px icon rail
    open: { type: Boolean, default: false },      // mobile: drawer visible
});
defineEmits(['update:collapsed', 'close']);

const route = useRoute();

const groups = [
    { title: '', items: [{ label: 'Return to site', to: '/', icon: ArrowLeft, exact: true }] },
    { title: 'Cloudflare', items: [{ label: 'New image', to: '/dashboard/cloudflare-images/new', icon: ImagePlus }] },
    {
        title: 'New content',
        items: [
            { label: 'New JAV', to: '/dashboard/javs/new', icon: SquarePlus },
            { label: 'New idol', to: '/dashboard/idols/new', icon: SquarePlus },
            { label: 'New category', to: '/dashboard/categories/new', icon: SquarePlus },
        ],
    },
    {
        title: 'Data center',
        items: [
            { label: 'JAVs', to: '/dashboard/javs/1', match: /^\/dashboard\/javs\/(\d+|edit)/, icon: Film },
            { label: 'Idols', to: '/dashboard/idols/1', match: /^\/dashboard\/idols\/(\d+|edit)/, icon: UserRound },
            { label: 'Categories', to: '/dashboard/categories', match: /^\/dashboard\/categories(\/edit|$)/, icon: Tags },
        ],
    },
];

const isActive = (item) => (item.match ? item.match.test(route.path) : !item.exact && route.path === item.to);

// Same log-out as before: clear the session cookies and reload on the home page.
const cookieEmail = useCookie('email');
const cookieToken = useCookie('token');

const logOut = () => {
    cookieEmail.value = null;
    cookieToken.value = null;
    reloadNuxtApp({
        path: "/",
        ttl: 1000, // default 10000
    });
}
</script>

<style scoped lang="scss">
.admin-sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    z-index: var(--z-drawer);
    display: flex;
    flex-direction: column;
    width: var(--sidebar-width);
    border-right: 1px solid var(--color-border);
    background: var(--color-surface);
    transform: translateX(-100%);
    // Closed drawer: also invisible, so its links are not reachable with Tab.
    visibility: hidden;
    transition:
        transform var(--duration-base) var(--ease),
        width var(--duration-base) var(--ease),
        visibility 0s linear var(--duration-base);

    &.is-open {
        transform: none;
        visibility: visible;
        box-shadow: var(--shadow-overlay);
        transition-delay: 0s;
    }

    ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }
}

.admin-sidebar__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--navbar-height);
    padding: 0 var(--space-3);
    border-bottom: 1px solid var(--color-border);
}

.admin-sidebar__brand {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: 0 var(--space-3);
    color: var(--color-text);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
    white-space: nowrap;

    svg {
        color: var(--color-primary-light);
    }

    &:hover {
        color: var(--color-text);
    }
}

.admin-sidebar__nav {
    flex: 1;
    padding: var(--space-3);
    overflow-y: auto;
}

.admin-sidebar__group + .admin-sidebar__group {
    margin-top: var(--space-4);
}

.admin-sidebar__heading {
    height: 24px;
    margin: 0 0 var(--space-1);
    padding: 0 var(--space-3);
    color: var(--color-text-disabled);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.06em;
    line-height: 24px;
    text-transform: uppercase;
    white-space: nowrap;
}

.admin-sidebar__link {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    width: 100%;
    height: 40px;
    padding: 0 var(--space-3);
    border: 0;
    border-radius: var(--radius-button);
    background: transparent;
    color: var(--color-text-secondary);
    font: inherit;
    font-weight: var(--font-weight-medium);
    text-align: left;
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

.admin-sidebar__footer {
    display: flex;
    flex-direction: column;
    gap: var(--space-1);
    padding: var(--space-3);
    border-top: 1px solid var(--color-border);
}

.admin-sidebar__collapse {
    display: none;
}

// Desktop: always visible; collapses to a 72px icon rail.
@media (min-width: 1024px) {
    .admin-sidebar {
        transform: none;
        visibility: visible;
        box-shadow: none;
    }

    .admin-sidebar__close {
        display: none;
    }

    .admin-sidebar__collapse {
        display: flex;
    }

    .admin-sidebar.is-collapsed {
        width: var(--sidebar-width-collapsed);

        // Labels stay in the accessibility tree; only hidden visually.
        .admin-sidebar__label {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0 0 0 0);
            white-space: nowrap;
        }

        .admin-sidebar__header {
            justify-content: center;
            padding: 0;
        }

        .admin-sidebar__brand {
            padding: 0;
        }

        .admin-sidebar__heading {
            border-top: 1px solid var(--color-border);
            height: 1px;
            margin: var(--space-2) var(--space-3);
            padding: 0;
        }

        .admin-sidebar__group:first-child .admin-sidebar__heading {
            display: none;
        }

        .admin-sidebar__link {
            justify-content: center;
            padding: 0;
        }
    }
}
</style>
