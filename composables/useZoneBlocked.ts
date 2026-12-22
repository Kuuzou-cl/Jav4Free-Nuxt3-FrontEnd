// Whether the browser stops requests to an address of the ads, asked once per visit. A HEAD
// request downloads nothing, and an ad blocker makes it fail.
const answers = new Map<string, Promise<boolean>>();

function isBlocked(url: string): Promise<boolean> {
    let answer = answers.get(url);
    if (!answer) {
        answer = fetch(url, { method: 'HEAD', mode: 'no-cors' }).then(() => false, () => true);
        answers.set(url, answer);
    }
    return answer;
}

/** The ads in the pages (components/AdSlot.vue). */
export function useZoneBlocked(): Promise<boolean> {
    return isBlocked('https://a.magsrv.com/ad-provider.js');
}

/** The ad of Bunny's player, which needs both Google's ad library and ExoClick. */
export async function usePlayerZoneBlocked(): Promise<boolean> {
    const [library, network] = await Promise.all([
        isBlocked('https://imasdk.googleapis.com/js/sdkloader/ima3.js'),
        useZoneBlocked(),
    ]);
    return library || network;
}
