<template>
    <div class="date-field">
        <UiInput
            v-model="date"
            :label="label"
            :error="error"
            placeholder="YYYY-MM-DD"
            maxlength="10"
            inputmode="numeric"
            autocomplete="off"
            @change="tidy"
        />
        <div class="date-field__pick">
            <UiIconButton label="Open the calendar" variant="secondary" @click="openCalendar"><CalendarDays :size="18" /></UiIconButton>
            <!-- Only for its calendar: it writes the date in the order of the browser's language. -->
            <input
                ref="calendar"
                type="date"
                class="date-field__calendar"
                min="1000-01-01"
                max="9999-12-31"
                tabindex="-1"
                aria-hidden="true"
                :value="isDate(date) ? date : ''"
                @change="date = $event.target.value"
            >
        </div>
    </div>
</template>

<script setup>
import { CalendarDays } from '@lucide/vue';

// Date written as the database keeps it, year-month-day, whatever the language of the browser.
defineProps({ label: { type: String, required: true } });
const date = defineModel({ type: String, required: true }); // '' if there is none

const calendar = ref(null);
const error = ref('');

function isDate(value) {
    if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
    const day = new Date(`${value}T00:00:00Z`);
    return !isNaN(day) && day.toISOString().startsWith(value); // not February 30
}

// Also takes 20240305, 2024/3/5 and 2024.3.5.
function tidy() {
    const parts = /^(\d{4})(?:(\d{2})(\d{2})|[-/. ](\d{1,2})[-/. ](\d{1,2}))$/.exec(date.value.trim());
    date.value = parts
        ? [parts[1], parts[2] ?? parts[4], parts[3] ?? parts[5]].map((part) => part.padStart(2, '0')).join('-')
        : date.value.trim();
    error.value = date.value && !isDate(date.value) ? 'Write it as year-month-day: 2024-03-05' : '';
}

watch(date, (value) => {
    if (!value || isDate(value)) error.value = '';
});

function openCalendar() {
    try {
        calendar.value.showPicker();
    } catch {
        calendar.value.focus(); // browsers without showPicker
    }
}
</script>

<style scoped lang="scss">
/* The label, the field and the error are cells of this grid, so that the button stays next to the field. */
.date-field {
    display: grid;
    grid-template-columns: minmax(0, 200px) auto;
    justify-content: start;
    gap: var(--space-2);

    :deep(.ui-field) {
        display: contents;
    }

    :deep(.ui-field__label),
    :deep(.ui-field__error) {
        grid-column: 1 / -1;
    }

    :deep(.ui-field__control) {
        grid-area: 2 / 1;
    }
}

.date-field__pick {
    position: relative;
    grid-area: 2 / 2;
}

/* Invisible, but in its place: the calendar opens next to it. */
.date-field__calendar {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    color-scheme: dark;
    pointer-events: none;
}
</style>
