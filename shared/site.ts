export const origin = 'https://dzadu.dev'
export const languages = ['en', 'fr'] as const
export type Language = (typeof languages)[number]
export const contactViews = ['email', 'name', 'role', 'socials', 'website'] as const
export type ContactView = (typeof contactViews)[number]

export const contact = {
  email: 'charles@dzadu.dev',
  first: 'Charles',
  last: 'Dzadu',
  handle: '@CharlesDzadu',
  website: 'dzadu.dev',
  github: 'https://github.com/charlesdzadu',
  linkedin: 'https://www.linkedin.com/in/charlesdzadu/',
  twitter: 'https://x.com/CharlesDzadu',
  cv: 'https://drive.google.com/file/d/1pVaL1HeF5xr-52raFZlCJwz1Zf8VTNYL/view?usp=sharing',
}

export const projects = [
  {
    id: 'edo',
    slug: 'edomatch-hr-suite',
    name: 'EdoMatch HR Suite',
    url: 'https://www.edomatch.com/hr-suite',
  },
  { id: 'korax', slug: 'korax', name: 'KORAX', url: 'https://koraxcoris.com/' },
  { id: 'gourmette', slug: 'la-gourmette', name: 'La Gourmette', url: 'https://lagourmette.app/en' },
] as const

export const views = ['product', 'engineering', 'role'] as const
export const topics = [
  { id: 'leadership', hash: '#edith', project: projects[0], section: '#role' },
  { id: 'mobile', hash: '#edith-mobile', project: projects[1], section: '#engineering' },
  { id: 'ai', hash: '#edith-ai', project: projects[0], section: '#engineering' },
] as const

export function localPath(path: string, locale: Language) {
  return locale === 'fr' ? '/fr' + (path === '/' ? '' : path) : path
}

export const pages = [
  { id: 'home', path: '/' },
  ...projects.map(({ id, slug }) => ({ id, path: '/work/' + slug })),
  { id: 'lab', path: '/lab' },
  { id: 'about', path: '/about' },
  { id: 'contact', path: '/contact' },
] as const

export const workPath = '/work/' + projects[0].slug
export const redirects = {
  '/projects': workPath,
  '/work': workPath,
  '/fr/work': localPath(workPath, 'fr'),
  '/contact-me': '/contact',
}
export const routes = pages.flatMap((page) => languages.map((lang) => localPath(page.path, lang)))
