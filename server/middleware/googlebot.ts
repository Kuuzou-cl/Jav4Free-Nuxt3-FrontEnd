// Sets event.context.googlebot when the request really comes from Google's crawler, so that the
// page is sent without the age notice (composables/useAgeGate.ts). Anyone can copy the user
// agent, so the IP is checked as Google asks: its reverse DNS name has to be Google's and that
// name has to lead back to the IP.
// https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot
import { Resolver } from 'node:dns/promises';
import { isIP } from 'node:net';

// The second one is the URL inspection of Search Console.
const USER_AGENT = /Googlebot|Google-InspectionTool/i;
const HOST = /\.(googlebot|google)\.com$/i;
const ONE_DAY = 24 * 60 * 60 * 1000;
const ONE_MINUTE = 60 * 1000;
const MAX_IPS = 1000;

const resolver = new Resolver({ timeout: 1000, tries: 2 });
const checked = new Map<string, { result: Promise<boolean>, expires: number }>();

async function belongsToGoogle(ip: string): Promise<boolean> {
  for (const host of (await resolver.reverse(ip)).filter((name) => HOST.test(name))) {
    const addresses = isIP(ip) === 6 ? await resolver.resolve6(host) : await resolver.resolve4(host);
    if (addresses.includes(ip)) return true;
  }
  return false;
}

function isGoogleIp(ip: string): Promise<boolean> {
  const known = checked.get(ip);
  if (known && known.expires > Date.now()) return known.result;

  const entry = { result: Promise.resolve(false), expires: Date.now() + ONE_DAY };
  entry.result = belongsToGoogle(ip).catch(() => {
    // No name, or the DNS failed: the notice stays, and it is checked again soon.
    entry.expires = Date.now() + ONE_MINUTE;
    return false;
  });
  if (checked.size >= MAX_IPS) checked.clear();
  checked.set(ip, entry);
  return entry.result;
}

export default defineEventHandler(async (event) => {
  if (event.path.startsWith('/api/') || !USER_AGENT.test(getHeader(event, 'user-agent') ?? '')) return;
  // Written by nginx (deploy/nginx.conf), which replaces whatever the client sends.
  const ip = getHeader(event, 'x-real-ip') ?? '';
  event.context.googlebot = isIP(ip) !== 0 && await isGoogleIp(ip);
})
