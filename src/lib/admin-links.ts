/** Match the CMS root and its child routes, including absolute and relative links. */
export function isAdminLink(href: string) {
  try {
    const { pathname } = new URL(href, 'https://site.invalid/')
    return /^\/admin(?:\/|$)/.test(decodeURIComponent(pathname))
  } catch {
    return false
  }
}
