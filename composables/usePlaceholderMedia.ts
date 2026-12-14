// True when NUXT_PUBLIC_PLACEHOLDER_MEDIA=true: components then show synthetic,
// non-explicit images (utils/placeholderMedia.ts) instead of the real media.
// Meant for development, demos and screenshots; off by default.
export function usePlaceholderMedia(): boolean {
    const value = useRuntimeConfig().public.placeholderMedia as unknown;
    return value === true || value === 'true';
}
