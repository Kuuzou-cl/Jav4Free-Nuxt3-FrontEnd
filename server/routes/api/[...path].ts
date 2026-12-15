// Pages call the API through this route (/api/...), both during SSR and from the
// browser, so the API itself never needs to be reachable from the internet.
// In production nginx currently answers /api/ itself with the full public API; once
// that block is removed (deploy/nginx.conf), browser requests arrive here instead.
// Only what the site uses gets through: reads, plus the one POST that is a read.
export default defineEventHandler((event) => {
  const path = event.path.replace(/^\/api/, '')
  const pathname = path.split('?')[0]

  const allowed = event.method === 'GET' || (event.method === 'POST' && pathname === '/javs/historyJav')
  if (!allowed) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }

  const base = useRuntimeConfig(event).apiInternalUrl.replace(/\/+$/, '')
  return proxyRequest(event, base + path)
})
