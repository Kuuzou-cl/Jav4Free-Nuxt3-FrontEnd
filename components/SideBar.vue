<template>
    <ul class="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
        <NuxtLink to="/dashboard" class="sidebar-brand d-flex align-items-center justify-content-center">
            <div class="sidebar-brand-text mx-3">Dashboard</div>
        </NuxtLink>
        <hr class="sidebar-divider my-0" />        
        <li class="nav-item active">
            <NuxtLink to="/" class="nav-link">
                <ArrowLeft :size="18" />
                <span>Return to Site</span>
            </NuxtLink>
        </li>
        <hr class="sidebar-divider" />
        <div class="sidebar-heading">Cloudflare</div>
        <li class="nav-item">
            <NuxtLink to="/dashboard/cloudflare-images/new" class="nav-link">
                <SquarePlus :size="18" />
                <span>New Image</span>
            </NuxtLink>
        </li>
        <hr class="sidebar-divider" />
        <div class="sidebar-heading">New Content</div>
        <li class="nav-item">
            <NuxtLink to="/dashboard/javs/new" class="nav-link">
                <SquarePlus :size="18" />
                <span>New Jav</span>
            </NuxtLink>
        </li>
        <li class="nav-item">
            <NuxtLink to="/dashboard/idols/new" class="nav-link">
                <SquarePlus :size="18" />
                <span>New Idol</span>
            </NuxtLink>
        </li>
        <li class="nav-item">
            <NuxtLink to="/dashboard/categories/new" class="nav-link">
                <SquarePlus :size="18" />
                <span>New Category</span>
            </NuxtLink>
        </li>
        <!-- Divider -->
        <hr class="sidebar-divider" />
        <!-- Heading -->
        <div class="sidebar-heading">Data Center</div>
        <li class="nav-item">
            <NuxtLink to="/dashboard/javs/1" class="nav-link">
                <Film :size="18" />
                <span>Javs</span>
            </NuxtLink>
        </li>
        <li class="nav-item">
            <NuxtLink to="/dashboard/idols/1" class="nav-link">
                <UserRound :size="18" />
                <span>Idols</span>
            </NuxtLink>
        </li>
        <li class="nav-item">
            <NuxtLink to="/dashboard/categories" class="nav-link">
                <Tags :size="18" />
                <span>Categories</span>
            </NuxtLink>
        </li>        
        <hr class="sidebar-divider d-none d-md-block" />
        <!-- Sidebar Toggler (Sidebar) -->
        <div class="text-center d-none d-md-inline">
            <button class="rounded-circle border-0" id="sidebarToggle" @click="logOut()">
                <LogOut :size="18" class="icon-navbar" />
            </button>
        </div>
    </ul>
</template>

<script setup>
import { ArrowLeft, Film, LogOut, SquarePlus, Tags, UserRound } from '@lucide/vue';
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
