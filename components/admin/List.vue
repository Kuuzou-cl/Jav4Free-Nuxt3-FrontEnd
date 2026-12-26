<template>
    <div class="page">
        <UiSectionHeader :level="1" :title="title" :subtitle="subtitle">
            <template v-if="createLabel" #actions>
                <UiButton :to="`/admin/${source.name}/new`" variant="primary">
                    <template #icon="{ size }"><Plus :size="size" /></template>
                    {{ createLabel }}
                </UiButton>
            </template>
        </UiSectionHeader>

        <div class="admin-list__tools">
            <form class="admin-list__search" role="search" @submit.prevent="show({ q: typed.trim() })">
                <UiInput v-model="typed" :label="searchLabel" hide-label type="search" :placeholder="searchLabel" autocomplete="off" enterkeyhint="search">
                    <template #icon="{ size }"><Search :size="size" /></template>
                </UiInput>
                <UiButton type="submit">Search</UiButton>
            </form>
            <UiSelect :model-value="state.filter" label="Show" :options="source.filters" @update:model-value="(filter) => show({ filter })">
                <template #icon="{ size }"><ListFilter :size="size" /></template>
            </UiSelect>
            <UiSelect :model-value="state.sort" label="Order by" :options="source.sorts" @update:model-value="(sort) => show({ sort })">
                <template #icon="{ size }"><ArrowUpDown :size="size" /></template>
            </UiSelect>
        </div>

        <!-- Focusable, so that the keyboard can scroll it where the table does not fit. -->
        <div v-if="list.rows.length" class="admin-list__scroll" role="region" :aria-label="title" tabindex="0">
            <table class="admin-list__table">
                <thead>
                    <tr>
                        <th v-for="column in columns" :key="column.key" scope="col" :class="{ 'is-number': column.number }">{{ column.label }}</th>
                        <th scope="col">Edit</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in list.rows" :key="row.id">
                        <td v-for="column in columns" :key="column.key" :class="{ 'is-number': column.number }">
                            <slot :name="column.key" :row="row">
                                {{ column.number ? row[column.key].toLocaleString('en') : row[column.key] }}
                            </slot>
                        </td>
                        <td>
                            <UiIconButton :to="`/admin/${source.name}/${row.id}`" :label="`Edit ${row.code ?? row.name}`" size="sm">
                                <template #default="{ size }"><Pencil :size="size" /></template>
                            </UiIconButton>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <UiEmptyState v-else title="Nothing found" description="Nothing matches this search and filter.">
            <UiButton :to="source.to({ q: '', filter: source.filters[0].value })">Show all</UiButton>
        </UiEmptyState>

        <UiPagination :page="state.page" :last-page="list.lastPage" :to="(page) => source.to({ page })" />
    </div>
</template>

<script setup>
import { ArrowUpDown, ListFilter, Pencil, Plus, Search } from '@lucide/vue';

// Table of a list of the admin area. Each column has a slot with its key, for what is not plain text.
const props = defineProps({
    title: { type: String, required: true },
    searchLabel: { type: String, required: true },
    columns: { type: Array, required: true }, // { key, label, number }
    source: { type: Object, required: true }, // what useAdminList returns
    createLabel: { type: String, default: '' }, // of the button to create one, if they can be created
});

const list = computed(() => props.source.list.value);
const state = computed(() => props.source.state.value);
const typed = ref(state.value.q);
watch(() => state.value.q, (q) => { typed.value = q; });

const show = (changes) => navigateTo(props.source.to(changes));

const subtitle = computed(() => {
    const { total, lastPage } = list.value;
    return [`${total.toLocaleString('en')} in total`, lastPage > 1 && `Page ${state.value.page} of ${lastPage}`].filter(Boolean).join(' · ');
});
</script>

<style scoped lang="scss">
.admin-list__tools {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
    margin-bottom: var(--space-4);
}

.admin-list__search {
    display: flex;
    flex: 1 1 280px;
    gap: var(--space-2);
    max-width: 480px;

    .ui-field {
        flex: 1;
    }
}

.admin-list__scroll {
    overflow-x: auto;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-card);
    background: var(--color-surface);
}

.admin-list__table {
    width: 100%;
    border-collapse: collapse;

    th,
    td {
        padding: var(--space-2) var(--space-4);
        text-align: left;
        vertical-align: middle;
    }

    th {
        padding-block: var(--space-3);
        color: var(--color-text-secondary);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-semibold);
        white-space: nowrap;
    }

    tbody tr {
        border-top: 1px solid var(--color-border);

        &:hover {
            background: var(--color-surface-hover);
        }
    }

    .is-number {
        text-align: right;
        font-variant-numeric: tabular-nums;
    }
}
</style>
