// Synthetic, non-explicit data for the dev-only /design-system page.
// Same shape as the API responses (see Jav4Free-NodeJS-API-MySQL services).
import { placeholderImage } from '../utils/placeholderMedia';

const CATEGORY_NAMES = ['Drama', 'Comedy', 'Outdoors', 'Travel', 'Documentary', 'Romance', 'Classic', 'Studio'];
const PERFORMER_NAMES = ['Performer One', 'Performer Two', 'Performer Three', 'Performer Four', 'Performer Five', 'Performer Six'];

export const fixtureCategories = CATEGORY_NAMES.map((name, i) => ({ id: i + 1, name }));

export const fixtureIdols = PERFORMER_NAMES.map((name, i) => ({
    id: i + 1,
    name,
    poster: placeholderImage(`idol-${i}`, { width: 300, height: 400, label: name.split(' ')[1] }),
    quantity: 3 + ((i * 7) % 40),
}));

export function fixtureJav(i: number) {
    const code = `DEMO-${String(100 + i).padStart(3, '0')}`;
    return {
        id: 1000 + i,
        code,
        title: [
            'Sample video title used to preview the card layout',
            'A longer synthetic title that wraps onto a second line so the card can be checked with realistic lengths',
            'Short title',
        ][i % 3],
        release_date: `2026-0${(i % 9) + 1}-1${i % 9}`,
        poster: placeholderImage(`poster-${i}`, { width: 800, height: 538, label: code }),
        static: placeholderImage(`static-${i}`, { width: 640, height: 360, label: code }),
        preview: '',
        video: '',
        vtt: '',
        hide: 0,
        categories: [fixtureCategories[i % 8], fixtureCategories[(i + 3) % 8]],
        idols: i % 4 === 3 ? [] : [{ id: (i % 6) + 1, name: PERFORMER_NAMES[i % 6] }],
    };
}

export const fixtureJavs = Array.from({ length: 8 }, (_, i) => fixtureJav(i));
