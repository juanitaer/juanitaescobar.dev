import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import en from '../src/locales/en.js'
import es from '../src/locales/es.js'

const outputDirectory = resolve('dist')
const productionEnvPath = resolve('.env.production')
const productionEnv = existsSync(productionEnvPath)
  ? Object.fromEntries(readFileSync(productionEnvPath, 'utf8').split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#') && line.includes('=')).map(line => {
      const separator = line.indexOf('=')
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    }))
  : {}
const siteUrl = String(process.env.VITE_SITE_URL || productionEnv.VITE_SITE_URL || 'https://juanitaescobar.dev').trim().replace(/\/$/, '')
const socialImage = String(process.env.VITE_SOCIAL_IMAGE_URL || productionEnv.VITE_SOCIAL_IMAGE_URL || `${siteUrl}/social/juanita-escobar-portfolio-og.png`).trim()
const sitemapPath = resolve(outputDirectory, 'sitemap.xml')
const robotsPath = resolve(outputDirectory, 'robots.txt')
const builtIndexPath = resolve(outputDirectory, 'index.html')

const localeMetadata = {
  es: { ...es.seo, alternateLocale: en.seo.ogLocale },
  en: { ...en.seo, alternateLocale: es.seo.ogLocale },
}

function replaceMeta(html, selector, value) {
  const pattern = new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*("\\s*/?>)`, 'i')
  if (!pattern.test(html)) throw new Error(`Missing metadata tag: ${selector}`)
  return html.replace(pattern, `$1${value}$2`)
}

function replaceLink(html, rel, hrefLang, href) {
  const languagePart = hrefLang ? `\\s+hreflang="${hrefLang}"` : ''
  const pattern = new RegExp(`(<link\\s+rel="${rel}"${languagePart}\\s+href=")[^"]*("\\s*/?>)`, 'i')
  if (!pattern.test(html)) throw new Error(`Missing link tag: ${rel}${hrefLang ? `:${hrefLang}` : ''}`)
  return html.replace(pattern, `$1${href}$2`)
}

function createLocaleHtml(template, language) {
  const metadata = localeMetadata[language]
  const canonicalUrl = `${siteUrl}/${language}`
  let html = template
    .replace(/<html\s+lang="[^"]+">/i, `<html lang="${language}">`)
    .replace(/<title>[^<]*<\/title>/i, `<title>${metadata.title}</title>`)

  html = replaceMeta(html, 'name="description"', metadata.description)
  html = replaceMeta(html, 'property="og:title"', metadata.ogTitle)
  html = replaceMeta(html, 'property="og:description"', metadata.ogDescription)
  html = replaceMeta(html, 'property="og:locale"', metadata.ogLocale)
  html = replaceMeta(html, 'property="og:locale:alternate"', metadata.alternateLocale)
  html = replaceMeta(html, 'property="og:url"', canonicalUrl)
  html = replaceMeta(html, 'property="og:image"', socialImage)
  html = replaceMeta(html, 'name="twitter:title"', metadata.ogTitle)
  html = replaceMeta(html, 'name="twitter:description"', metadata.ogDescription)
  html = replaceMeta(html, 'name="twitter:image"', socialImage)
  html = replaceLink(html, 'canonical', '', canonicalUrl)
  html = replaceLink(html, 'alternate', 'es', `${siteUrl}/es`)
  html = replaceLink(html, 'alternate', 'en', `${siteUrl}/en`)
  html = replaceLink(html, 'alternate', 'x-default', `${siteUrl}/es`)
  return html
}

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

const builtIndex = readFileSync(builtIndexPath, 'utf8')
for (const language of Object.keys(localeMetadata)) {
  const localeDirectory = resolve(outputDirectory, language)
  mkdirSync(localeDirectory, { recursive: true })
  writeFileSync(resolve(localeDirectory, 'index.html'), createLocaleHtml(builtIndex, language))
}
