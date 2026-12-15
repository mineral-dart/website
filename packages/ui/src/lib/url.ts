/**
 * Page links end with a slash: the static hosts serve `/page/index.html` and
 * answer `/page` with a 308 redirect, which costs a round trip per click and
 * defeats prefetching. Files (a dot in the last segment), anchors and links to
 * other sites are returned unchanged. Pass `origin` to also fix absolute URLs
 * on that site.
 */
export function withTrailingSlash(href: string, origin?: string): string {
  let prefix = ''
  let rest = href
  if (origin && href.startsWith(origin)) {
    prefix = origin
    rest = href.slice(origin.length) || '/'
  }
  if (!rest.startsWith('/') || rest.startsWith('//')) return href
  const cut = rest.search(/[?#]/)
  const path = cut === -1 ? rest : rest.slice(0, cut)
  const tail = cut === -1 ? '' : rest.slice(cut)
  const last = path.split('/').pop() ?? ''
  if (path.endsWith('/') || last.includes('.')) return href
  return `${prefix}${path}/${tail}`
}
