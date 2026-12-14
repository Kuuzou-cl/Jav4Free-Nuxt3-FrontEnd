// Opens and closes a <UiModal> by id through Bootstrap's modal JS (client only).
export function useModal(id: string) {
    const instance = () => {
        if (import.meta.server) return null;
        const el = document.getElementById(id);
        const { $bootstrap } = useNuxtApp() as unknown as { $bootstrap?: typeof import('bootstrap') };
        return el && $bootstrap ? $bootstrap.Modal.getOrCreateInstance(el) : null;
    };

    return {
        show: () => instance()?.show(),
        hide: () => instance()?.hide(),
    };
}
