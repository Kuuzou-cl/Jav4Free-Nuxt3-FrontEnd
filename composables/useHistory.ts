// Videos watched on this device, kept in the `history` cookie (oldest first, as always).
const MAX_VIDEOS = 100; // browsers drop cookies over 4 KB
const ONE_YEAR = 60 * 60 * 24 * 365;

export function useHistory() {
    const cookie = useCookie<unknown>('history', { maxAge: ONE_YEAR, sameSite: 'lax' });

    return {
        /** Ids, the last watched first. */
        recent: (): number[] => [...parseHistoryCookie(cookie.value)].reverse(),
        add(id: number) {
            const ids = parseHistoryCookie(cookie.value).filter((other) => other !== id);
            cookie.value = JSON.stringify([...ids, id].slice(-MAX_VIDEOS));
        },
    };
}
