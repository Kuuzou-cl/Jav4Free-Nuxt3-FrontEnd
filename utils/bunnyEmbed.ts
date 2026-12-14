// Bunny Stream videos are played through Bunny's own player, embedded in an iframe.
// The `video` column may hold the share link (`/play/{library}/{video}`) or the
// embed link (`/embed/{library}/{video}`), on player.mediadelivery.net or the
// older iframe.mediadelivery.net. Both become the embed URL; anything else
// returns null so the page can show "video unavailable".

const BUNNY_HOSTS = new Set(['player.mediadelivery.net', 'iframe.mediadelivery.net']);

export function bunnyEmbedUrl(value: string | null | undefined): string | null {
    if (!value) return null;

    let url: URL;
    try {
        url = new URL(value.trim());
    } catch {
        return null;
    }
    if (!BUNNY_HOSTS.has(url.hostname)) return null;

    const match = url.pathname.match(/^\/(?:play|embed)\/(\d+)\/([0-9a-f-]+)\/?$/i);
    if (!match) return null;

    const [, libraryId, videoId] = match;
    const embed = new URL(`https://${url.hostname}/embed/${libraryId}/${videoId}`);
    // Keep any player options already stored with the link (e.g. ?autoplay=false).
    url.searchParams.forEach((v, k) => embed.searchParams.set(k, v));
    return embed.toString();
}
