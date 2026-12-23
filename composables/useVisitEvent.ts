// Notes something the visitor did, for the statistics (plugins/visits.client.ts).
interface VisitEvent {
    to?: string;      // address a link leads to
    seconds?: number; // time the page was in view
}

export function useVisitEvent(): (name: string, data?: VisitEvent) => void {
    const nuxtApp = useNuxtApp();
    return (name, data) => { nuxtApp.callHook('visit:event', name, data); };
}

declare module '#app' {
    interface RuntimeNuxtHooks {
        'visit:event': (name: string, data?: VisitEvent) => void;
    }
}
