// Whether the visitor still has to say to be an adult, kept in a cookie so that the server
// already sends the page covered (or not). Google's crawler, which cannot accept the notice,
// gets the page without it (server/middleware/googlebot.ts).
const ONE_YEAR = 60 * 60 * 24 * 365;

export function useAgeGate() {
    const cookie = useCookie<string | number | null>('adult', { maxAge: ONE_YEAR, sameSite: 'lax' });
    const route = useRoute();
    // Decided by the server and sent to the browser with the page.
    const crawler = useState<boolean>('googlebot', () => useRequestEvent()?.context.googlebot === true);

    return {
        required: computed(() => !crawler.value && String(cookie.value) !== '1' && route.meta.ageGate !== false),
        crawler, // true: no ads and no views
        confirm() {
            cookie.value = 1;
        },
    };
}
