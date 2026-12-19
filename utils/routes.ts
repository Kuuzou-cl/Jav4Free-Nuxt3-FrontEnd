// Links whose path carries free text. Names may have characters that break a path, such as
// the slash of "Unknown/Amateur", so they are always encoded here.
const path = (base: string, text: string, page: number | string) => `/${base}/${encodeURIComponent(text)}/${page}`;

export const idolPath = (name: string, page: number | string = 1) => path('av-idol', name, page);
export const categoryPath = (name: string, page: number | string = 1) => path('categories', name, page);
export const searchPath = (query: string, page: number | string = 1) => path('search', query, page);
