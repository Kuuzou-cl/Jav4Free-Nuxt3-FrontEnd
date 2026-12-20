import type { MaybeRefOrGetter } from 'vue';

// Time over the card before anything is downloaded: crossing the grid must not start clips.
const DELAY = 300;

/**
 * Plays the short clip of a video card while the mouse is over it. Bind `handlers` to the card
 * (`v-on="handlers"`) and pass `src` to MediaThumb: it is '' except while the clip has to play.
 * Never on touch, with reduced motion, with data saving or before the age notice is accepted.
 */
export function useHoverPreview(preview: MaybeRefOrGetter<string | null | undefined>) {
    const placeholderMode = usePlaceholderMedia();
    const ageGate = useAgeGate();
    const active = ref(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    function stop() {
        clearTimeout(timer);
        active.value = false;
    }

    function start(event: PointerEvent) {
        if (event.pointerType !== 'mouse' || !toValue(preview) || placeholderMode || ageGate.required.value) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
        clearTimeout(timer);
        timer = setTimeout(() => { active.value = true; }, DELAY);
    }

    onBeforeUnmount(stop);

    return {
        src: computed(() => (active.value ? toValue(preview) || '' : '')),
        handlers: { pointerenter: start, pointerleave: stop, pointercancel: stop },
    };
}
