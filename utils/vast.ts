// Reads a video ad (VAST 3), following the ones that only point to another network
// ("wrappers"), whose view and click addresses count too.

export interface VideoAd {
    media: string;
    clickThrough: string | null;
    clickTracking: string[];
    impressions: string[];
    errors: string[];
    /** Addresses to call by event: start, firstQuartile, midpoint, thirdQuartile, complete, skip... */
    tracking: Record<string, string[]>;
    /** Addresses to call when the ad reaches a second. */
    progress: { at: number, url: string }[];
    skipAfter: number;
}

const MAX_WRAPPERS = 4;
const DEFAULT_SKIP = 5;
const MAX_WIDTH = 1280;

/** Tells the network about something that happened; the answer does not matter. */
export function callVastUrls(urls: string[] = [], errorCode?: number) {
    for (const url of urls) {
        const full = url
            .replace(/\[ERRORCODE\]|%5BERRORCODE%5D/gi, String(errorCode ?? 900))
            .replace(/\[CACHEBUSTING\]|%5BCACHEBUSTING%5D/gi, String(Math.floor(Math.random() * 1e8)));
        fetch(full, { mode: 'no-cors', credentials: 'include', keepalive: true }).catch(() => {});
    }
}

/** "00:00:05.0" in seconds; null for anything else, like a percentage. */
function seconds(value: string | null): number | null {
    const match = value?.trim().match(/^(\d+):(\d+):(\d+(?:\.\d+)?)$/);
    return match ? Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]) : null;
}

const isWebUrl = (url: string | null | undefined): url is string => /^https?:\/\//i.test(url ?? '');
const secure = (url: string) => url.replace(/^http:/i, 'https:');

function urls(parent: ParentNode, selector: string): string[] {
    return [...parent.querySelectorAll(selector)].map((node) => node.textContent?.trim()).filter(isWebUrl).map(secure);
}

function bestMedia(ad: Element): string | null {
    const files = [...ad.querySelectorAll('Linear MediaFile')]
        .filter((file) => file.getAttribute('type') === 'video/mp4' && isWebUrl(file.textContent?.trim()))
        .map((file) => ({ url: secure(file.textContent!.trim()), width: Number(file.getAttribute('width')) || 0 }))
        .sort((a, b) => b.width - a.width);
    return (files.find((file) => file.width <= MAX_WIDTH) ?? files.at(-1))?.url ?? null;
}

/** The ad to play, or null when there is none or a network cannot be reached. */
export async function loadVideoAd(source: string, signal: AbortSignal): Promise<VideoAd | null> {
    const found: Omit<VideoAd, 'media'> = {
        clickThrough: null, clickTracking: [], impressions: [], errors: [], tracking: {}, progress: [], skipAfter: DEFAULT_SKIP,
    };
    let url: string | undefined = source;

    for (let step = 0; url && step <= MAX_WRAPPERS; step++) {
        let ad: Element | null;
        try {
            const response = await fetch(url, { signal, credentials: step === 0 ? 'include' : 'omit' });
            ad = new DOMParser().parseFromString(await response.text(), 'text/xml').querySelector('Ad');
        } catch {
            if (step > 0) callVastUrls(found.errors, 301); // the other network does not answer
            return null;
        }
        if (!ad) {
            if (step > 0) callVastUrls(found.errors, 303); // nor has an ad
            return null;
        }

        found.impressions.push(...urls(ad, 'Impression'));
        found.errors.push(...urls(ad, 'Error'));
        found.clickTracking.push(...urls(ad, 'Linear ClickTracking'));
        for (const node of ad.querySelectorAll('Linear Tracking')) {
            const name = node.getAttribute('event') ?? '';
            const target = node.textContent?.trim();
            if (!isWebUrl(target)) continue;
            if (name === 'progress') {
                const at = seconds(node.getAttribute('offset'));
                if (at !== null) found.progress.push({ at, url: secure(target) });
            } else {
                (found.tracking[name] ??= []).push(secure(target));
            }
        }

        if (ad.querySelector('InLine')) {
            const media = bestMedia(ad);
            if (!media) {
                callVastUrls(found.errors, 403); // no video this player can show
                return null;
            }
            found.clickThrough = urls(ad, 'Linear ClickThrough')[0] ?? null;
            found.skipAfter = seconds(ad.querySelector('Linear')?.getAttribute('skipoffset') ?? null) ?? DEFAULT_SKIP;
            return { ...found, media };
        }
        url = urls(ad, 'VASTAdTagURI')[0];
    }
    callVastUrls(found.errors, 302); // too many wrappers
    return null;
}
