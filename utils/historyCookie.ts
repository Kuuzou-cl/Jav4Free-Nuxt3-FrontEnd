// The `history` cookie is written as JSON.stringify(ids), so useCookie() reads it
// back as the string "[1,2]" rather than an array. Calling .push()/.reverse() on
// that string threw on the watch and history pages. This returns the id list
// whatever form the cookie has (array, JSON string, empty), so existing cookies
// keep working and the stored format does not change.
export function parseHistoryCookie(value: unknown): number[] {
    if (Array.isArray(value)) return value;
    if (typeof value === 'string' && value.trim()) {
        try {
            const parsed = JSON.parse(value);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }
    return [];
}
