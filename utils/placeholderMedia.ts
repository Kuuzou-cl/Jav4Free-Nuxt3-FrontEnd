// Synthetic, non-explicit placeholder images: an abstract gradient with the
// item's label (e.g. the video code). Used as the fallback when a real image
// fails to load and, in development, by the placeholder-media mode and the
// /design-system page. Pure SVG data URIs: no network requests.

const HUES = [262, 252, 276, 238, 290, 224];

function hash(value: string): number {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
        h ^= value.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function escapeXml(value: string): string {
    return value.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export interface PlaceholderOptions {
    width?: number;
    height?: number;
    label?: string;
}

export function placeholderImage(seed: string | number, options: PlaceholderOptions = {}): string {
    const { width = 640, height = 360, label = '' } = options;
    const h = hash(String(seed));
    const hue = HUES[h % HUES.length];
    const cx = 20 + (h % 60);
    const cy = 20 + ((h >> 8) % 60);
    const r = Math.round(Math.min(width, height) * (0.35 + ((h >> 16) % 30) / 100));
    const fontSize = Math.round(Math.min(width, height) / 7);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="hsl(${hue} 32% 20%)"/><stop offset="1" stop-color="hsl(${hue + 24} 28% 9%)"/>
</linearGradient></defs>
<rect width="100%" height="100%" fill="url(#g)"/>
<circle cx="${cx}%" cy="${cy}%" r="${r}" fill="hsl(${hue} 60% 70%)" fill-opacity="0.08"/>
<circle cx="${100 - cx}%" cy="${100 - cy / 2}%" r="${Math.round(r / 2)}" fill="hsl(${hue} 60% 70%)" fill-opacity="0.06"/>
${label ? `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="600" font-size="${fontSize}" letter-spacing="1" fill="#F4F4F5" fill-opacity="0.72">${escapeXml(label)}</text>` : ''}
</svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
