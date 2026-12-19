// Whether the visitor still has to say to be an adult, kept in a cookie so that the server
// already sends the page covered (or not).
const ONE_YEAR = 60 * 60 * 24 * 365;

export function useAgeGate() {
    const cookie = useCookie<string | number | null>('adult', { maxAge: ONE_YEAR, sameSite: 'lax' });
    const route = useRoute();

    return {
        required: computed(() => String(cookie.value) !== '1' && route.meta.ageGate !== false),
        confirm() {
            cookie.value = 1;
        },
    };
}
