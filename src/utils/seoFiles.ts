/** Address of a prerendered file: "projetos/purple/index.html" becomes "/projetos/purple". */
const toPath = (file: string) => file.replace(/\/?index\.html$/, '').replace(/^(?=.)/, '/')

export const sitemap = (files: string[], siteUrl: string) => {
  const urls = files
    .map(toPath)
    .sort()
    .map(path => `  <url><loc>${siteUrl}${path}</loc></url>`)

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

export const robots = (siteUrl: string) => `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
