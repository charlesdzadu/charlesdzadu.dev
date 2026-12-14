import { languages, localPath, origin, pages } from '../../shared/site'

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  const urls = pages.flatMap(({ path }) => {
    const links = languages.map((lang) => ({ lang, url: origin + localPath(path, lang) }))
    const alternates = links
      .map(({ lang, url }) => '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + url + '"/>')
      .join('')
    return links.map(({ url }) => '<url><loc>' + url + '</loc>' + alternates + '</url>')
  })
  return (
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
    urls.join('') +
    '</urlset>'
  )
})
