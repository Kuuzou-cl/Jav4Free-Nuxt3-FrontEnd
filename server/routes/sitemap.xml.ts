// Every page for search engines: the published videos, idols and categories (first pages only;
// the rest are linked from them).
import { categoryPath, idolPath, javPath } from '../../utils/routes';

interface Sitemap { Response: { Javs: string[], Idols: string[], Categories: string[] } }

const PAGES = ['/', '/javs', '/categories', '/av-idol/1', '/weekly-top/1', '/terms', '/privacy', '/content-removal', '/contact'];
const MAX_URLS = 50000; // limit of the format

const escapeXml = (text: string) => text.replace(/[<>&"']/g, (char) => `&#${char.charCodeAt(0)};`);

export default defineCachedEventHandler(async (event) => {
  const { apiInternalUrl, public: { siteUrl } } = useRuntimeConfig(event)
  const { Response: { Javs, Idols, Categories } } = await $fetch<Sitemap>('/javs/getsitemap', { baseURL: apiInternalUrl })
  const paths = [
    ...PAGES,
    ...Categories.map((name) => categoryPath(name)),
    ...Idols.map((name) => idolPath(name)),
    ...Javs.map((code) => javPath(code))
  ].slice(0, MAX_URLS)

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `<url><loc>${escapeXml(siteUrl + path)}</loc></url>`),
    '</urlset>'
  ].join('\n')
}, { maxAge: 60 * 10, swr: false, name: 'sitemap', getKey: () => 'all' })
