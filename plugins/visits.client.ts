// Statistics of visits: pages, clicks and time, sent to server/routes/visit.post.ts. No cookies
// and nothing stored in the browser. Not in development, nor for Google's crawler,
// nor in the admin area.
const MIN_SECONDS = 10; // a page seen for less does not count as read

export default defineNuxtPlugin((nuxtApp) => {
    if (import.meta.dev || useState<boolean>('googlebot').value) return;

    const router = useRouter();
    let url = '';
    let cache: string | undefined; // lets Umami recognise the visit; lost when the page closes

    async function send(data: Record<string, unknown>) {
        if (/^\/admin(\/|$)/.test(url)) return; // the administrator is not a visitor
        try {
            const response = await fetch('/visit', {
                method: 'POST',
                keepalive: true, // also when the page is closing
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, cache, screen: `${screen.width}x${screen.height}`, language: navigator.language, ...data }),
            });
            if (response.status === 200) cache = (await response.json()).cache;
        } catch {
            // Blocked or offline: nothing depends on it.
        }
    }

    // Time in view of the current page.
    let seen = 0;
    let since = 0; // 0 while hidden
    let sent = 0;
    const secondsSeen = () => (seen + (since && performance.now() - since)) / 1000;

    function openPage(address: string, referrer: string) {
        url = visitPath(address);
        seen = 0;
        sent = 0;
        since = document.visibilityState === 'visible' ? performance.now() : 0;
        send({ referrer });
    }

    // Without this, Umami would not know how long the last page of a visit was open.
    function sendTime() {
        const seconds = secondsSeen();
        if (seconds - sent < MIN_SECONDS) return;
        sent = seconds;
        send({ name: 'time-on-page', seconds });
    }

    nuxtApp.hook('app:mounted', () => {
        let referrer = '';
        try {
            const from = new URL(document.referrer);
            // Without its query, which may have what was searched there.
            referrer = from.origin === location.origin ? visitPath(from.href) : from.origin + from.pathname;
        } catch {
            // Came directly.
        }
        openPage(router.currentRoute.value.fullPath, referrer);

        router.afterEach((to, _from, failure) => {
            if (failure || visitPath(to.fullPath) === url) return;
            sendTime();
            openPage(to.fullPath, url);
        });

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                since = performance.now();
            } else {
                sendTime();
                seen += since && performance.now() - since;
                since = 0;
            }
        });

        // Clicks on links of the site, named after the part of the page they are in: the id or
        // label its section, nav or list already has for screen readers.
        document.addEventListener('click', ({ target }) => {
            const link = target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
            if (!link || link.origin !== location.origin || link.pathname.startsWith('/spot/')) return;
            const part = link.closest('section[aria-labelledby], nav[aria-label]') ?? link.closest('ul[aria-label]');
            const name = part?.getAttribute('aria-labelledby') ?? part?.getAttribute('aria-label') ?? 'other';
            send({ name: `click ${name.toLowerCase()}`, to: visitPath(link.href) });
        }, { capture: true });
    });

    nuxtApp.hook('visit:event', (name, data) => { if (url) send({ name, ...data }); });
});
