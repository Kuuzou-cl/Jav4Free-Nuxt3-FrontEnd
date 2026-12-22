// Whether the browser stops requests to the ad network, asked once per visit. A HEAD request
// downloads nothing, and an ad blocker makes it fail.
let answer: Promise<boolean> | undefined;

export function useZoneBlocked(): Promise<boolean> {
    answer ??= fetch('https://a.magsrv.com/ad-provider.js', { method: 'HEAD', mode: 'no-cors' })
        .then(() => false, () => true);
    return answer;
}
