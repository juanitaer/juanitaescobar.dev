import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outputDirectory = resolve('dist')
const productionEnvPath = resolve('.env.production')
const productionEnv = existsSync(productionEnvPath)
  ? Object.fromEntries(readFileSync(productionEnvPath, 'utf8').split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#') && line.includes('=')).map(line => {
      const separator = line.indexOf('=')
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    }))
  : {}
const siteUrl = String(process.env.VITE_SITE_URL || productionEnv.VITE_SITE_URL || '').trim().replace(/\/$/, '')
const sitemapPath = resolve(outputDirectory, 'sitemap.xml')
const robotsPath = resolve(outputDirectory, 'robots.txt')

const robots = ['User-agent: *', 'Allow: /']

if (siteUrl) {
  const lastModified = new Date().toISOString().slice(0, 10)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${siteUrl}/es</loc>
    <lastmod>${lastModified}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/es" />
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/es" />
  </url>
  <url>
    <loc>${siteUrl}/en</loc>
    <lastmod>${lastModified}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${siteUrl}/es" />
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/es" />
  </url>
</urlset>
`
  writeFileSync(sitemapPath, sitemap)
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
} else if (existsSync(sitemapPath)) {
  rmSync(sitemapPath)
}

writeFileSync(robotsPath, `${robots.join('\n')}\n`)
