const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

/** Vercel's own production host wins, so a wrong or missing env var can't publish localhost canonicals. */
export const SITE_URL = vercelHost ? `https://${vercelHost}` : (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')
export const THEME_STORAGE_KEY = 'skm-theme-v3'
export const SCROLL_OFFSET = -90
export const HIRE_HREF = '/#hire'

export interface NavLink {
  href: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { href: '/#stack', label: 'Stack' },
  { href: '/#work', label: 'Projects' },
  { href: '/projects', label: 'Client work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#open-source', label: 'Open source' },
]
