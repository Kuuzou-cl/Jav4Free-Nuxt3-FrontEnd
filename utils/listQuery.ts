// Values of a list page's query (?sort=…&q=…): text from the URL, so anything may come.
import type { LocationQueryValue } from 'vue-router';

type QueryValue = LocationQueryValue | LocationQueryValue[] | undefined;

export const queryText = (value: QueryValue): string => String((Array.isArray(value) ? value[0] : value) ?? '').trim();

/** The option that the query names, or the first one. */
export const queryOption = <T extends { value: string }>(options: T[], value: QueryValue): T =>
    options.find((option) => option.value === queryText(value)) ?? options[0]!;

export const videoCount = (total: number): string => `${total} ${total === 1 ? 'video' : 'videos'}`;
