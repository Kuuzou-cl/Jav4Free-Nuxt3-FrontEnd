// Address of a page as the statistics keep it: never with what the visitor typed.
const KEPT = /^(sort|page|utm_[a-z]+)$/;

export function visitPath(address: string): string {
    const url = new URL(address, 'https://site.invalid');
    if (url.pathname.startsWith('/search/')) return '/search';
    const query = new URLSearchParams([...url.searchParams].filter(([key]) => KEPT.test(key))).toString();
    return url.pathname + (query && `?${query}`);
}
