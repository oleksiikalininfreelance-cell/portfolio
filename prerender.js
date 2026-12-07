// Runs after `vite build`: puts the rendered page, SEO tags and analytics into
// dist/index.html, and writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, site, casesFile } = await import(
  pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href
)

const seo = site.seo || {}
const base = process.env.BASE_PATH || '/'
const siteUrl = (seo.siteUrl || '').replace(/\/$/, '') + base.replace(/\/$/, '')
const pageUrl = siteUrl ? siteUrl + '/' : ''
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const title = seo.pageTitle || `${site.name} — ${site.title}`
const description = seo.description || site.tagline
const ogImage = siteUrl ? `${siteUrl}/og-image.png` : ''

const sameAs = [site.upwork, site.linkedin, site.telegram, site.instagram]
  .filter(Boolean)
  .map((v) => (v.startsWith('http') ? v : null))
  .filter(Boolean)

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.title,
  description,
  url: pageUrl || undefined,
  image: ogImage || undefined,
  address: { '@type': 'PostalAddress', addressCountry: 'UA' },
  knowsAbout: ['n8n', 'Workflow automation', 'API integration', 'Slack API', 'Google Workspace', 'AI automation', 'Docker'],
  sameAs: sameAs.length ? sameAs : undefined,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'n8n automation services',
    itemListElement: (site.services || []).map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.text },
    })),
  },
  subjectOf: (casesFile.cases || []).map((c) => ({ '@type': 'CreativeWork', name: c.title, description: c.description })),
}

let analytics = ''
if (seo.googleAnalyticsId) {
  const id = esc(seo.googleAnalyticsId)
  analytics += `
    <script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`
}
if (seo.cloudflareAnalyticsToken) {
  analytics += `
    <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${esc(seo.cloudflareAnalyticsToken)}"}'></script>`
}

const head = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    ${seo.keywords ? `<meta name="keywords" content="${esc(seo.keywords)}" />` : ''}
    <meta name="author" content="${esc(site.name)}" />
    <meta name="theme-color" content="#0e1424" />
    ${pageUrl ? `<link rel="canonical" href="${esc(pageUrl)}" />` : ''}
    <meta property="og:type" content="profile" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    ${pageUrl ? `<meta property="og:url" content="${esc(pageUrl)}" />` : ''}
    ${ogImage ? `<meta property="og:image" content="${esc(ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    ${ogImage ? `<meta name="twitter:image" content="${esc(ogImage)}" />` : ''}
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${analytics}`

const file = path.join(dist, 'index.html')
let html = fs.readFileSync(file, 'utf8')
html = html
  .replace(/<title>.*?<\/title>\s*/s, '')
  .replace(/<meta name="description"[^>]*>\s*/, '')
  .replace('</head>', `${head}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
fs.writeFileSync(file, html)

if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10)
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${esc(pageUrl)}</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>
</urlset>
`
  )
}
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /admin/
${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`
)

console.log('Prerendered index.html, sitemap.xml, robots.txt')
