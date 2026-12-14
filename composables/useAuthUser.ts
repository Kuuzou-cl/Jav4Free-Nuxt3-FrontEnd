// Session state shared by the whole app.
//
// Before: Navbar, Footer and every CardJavFull called POST /users/currentAlive
// on their own (3–5 requests per page). Now the check runs once per app load:
// on the server during SSR (the result travels to the client in the payload)
// or on the first client call. Same endpoint, headers and body as before.
// Login and logout reload the app, so the state is always fresh after them.

interface AuthState {
    checked: boolean;
    alive: boolean;
    data: Record<string, any> | null; // decoded token from the API (email, userAdmin…)
}

export async function useAuthUser() {
    const api = useRuntimeConfig().public.apiBase;
    const cookieEmail = useCookie<string | null>('email');
    const cookieToken = useCookie<string | null>('token');
    const state = useState<AuthState>('auth-user', () => ({ checked: false, alive: false, data: null }));
    const nuxtApp = useNuxtApp() as ReturnType<typeof useNuxtApp> & { _authCheck?: Promise<void> };

    const check = async () => {
        if (cookieEmail.value == null || cookieToken.value == null) {
            state.value = { checked: true, alive: false, data: null };
            return;
        }
        const headers = new Headers();
        headers.append('authorization', cookieToken.value);
        try {
            const res = await $fetch<{ alive: boolean; data?: Record<string, any> }>(api + '/users/currentAlive', {
                method: 'POST',
                headers,
                body: { email: cookieEmail.value },
            });
            if (res?.alive) {
                state.value = { checked: true, alive: true, data: res.data ?? null };
            } else {
                // Expired or invalid session: same cleanup as before.
                state.value = { checked: true, alive: false, data: null };
                cookieEmail.value = null;
                cookieToken.value = null;
            }
        } catch {
            // API unreachable: treat as logged out for this load, keep the cookies.
            state.value = { checked: true, alive: false, data: null };
        }
    };

    if (!state.value.checked) {
        // Concurrent callers (navbar, cards…) share one in-flight request.
        nuxtApp._authCheck ||= check();
        await nuxtApp._authCheck;
    }

    const logOut = () => {
        cookieEmail.value = null;
        cookieToken.value = null;
        reloadNuxtApp({ path: '/', ttl: 1000 });
    };

    return {
        isLoggedIn: computed(() => state.value.alive),
        isAdmin: computed(() => state.value.alive && state.value.data?.userAdmin == 1),
        email: computed(() => cookieEmail.value),
        logOut,
    };
}
