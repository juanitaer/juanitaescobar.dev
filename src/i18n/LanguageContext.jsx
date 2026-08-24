import { useEffect, useMemo, useState } from 'react'
import es from '../locales/es.js'
import en from '../locales/en.js'
import { LanguageContext } from './language-context.js'

const dictionaries = { es, en }
const productionOrigin = String(import.meta.env.VITE_SITE_URL || '').trim().replace(/\/$/, '')
const socialImage = String(import.meta.env.VITE_SOCIAL_IMAGE_URL || 'https://juanitaescobar.dev/social/juanita-escobar-portfolio-og.png').trim()

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
}

function setLink(rel, href, hrefLang) {
  const selector = hrefLang ? `link[rel="${rel}"][hreflang="${hrefLang}"]` : `link[rel="${rel}"]`
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    if (hrefLang) element.hreflang = hrefLang
    document.head.appendChild(element)
  }
  element.href = href
}

function routeLanguage() {
  const route = window.location.pathname.split('/').filter(Boolean)[0]
  return route === 'es' || route === 'en' ? route : null
}

function getInitialLanguage() {
  return routeLanguage() || 'es'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const setLanguage = nextLanguage => {
    if (!dictionaries[nextLanguage]) return
    setLanguageState(nextLanguage)
    window.localStorage.setItem('portfolio-language', nextLanguage)
    const nextPath = `/${nextLanguage}${window.location.hash}`
    window.history.replaceState({}, '', nextPath)
  }

  useEffect(() => {
    const syncLanguageFromRoute = () => {
      const nextLanguage = routeLanguage()
      if (nextLanguage) setLanguageState(nextLanguage)
      else window.history.replaceState({}, '', `/es${window.location.hash}`)
    }
    syncLanguageFromRoute()
    window.addEventListener('popstate', syncLanguageFromRoute)
    return () => window.removeEventListener('popstate', syncLanguageFromRoute)
  }, [])

  useEffect(() => {
    const dictionary = dictionaries[language]
    const alternateLanguage = language === 'es' ? 'en' : 'es'
    const canonicalUrl = productionOrigin ? `${productionOrigin}/${language}` : ''
    document.documentElement.lang = language
    document.title = dictionary.seo.title
    window.localStorage.setItem('portfolio-language', language)
    if (window.location.pathname !== `/${language}`) window.history.replaceState({}, '', `/${language}${window.location.hash}`)

    setMeta('meta[name="description"]', { name: 'description', content: dictionary.seo.description })
    setMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow' })
    setMeta('meta[property="og:title"]', { property: 'og:title', content: dictionary.seo.ogTitle })
    setMeta('meta[property="og:description"]', { property: 'og:description', content: dictionary.seo.ogDescription })
    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: dictionary.seo.ogLocale })
    setMeta('meta[property="og:locale:alternate"]', { property: 'og:locale:alternate', content: dictionaries[alternateLanguage].seo.ogLocale })
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })

    if (canonicalUrl) {
      setLink('canonical', canonicalUrl)
      setLink('alternate', `${productionOrigin}/es`, 'es')
      setLink('alternate', `${productionOrigin}/en`, 'en')
      setLink('alternate', `${productionOrigin}/es`, 'x-default')
      setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    }
    if (socialImage) {
      setMeta('meta[property="og:image"]', { property: 'og:image', content: socialImage })
      setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: socialImage })
    }
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, t: dictionaries[language] }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
