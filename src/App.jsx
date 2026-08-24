import { Fragment, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Code2, CodeXml, Menu, Monitor, PanelsTopLeft, PenTool, Rocket, Search, Sparkles, Workflow, X } from 'lucide-react'
import './App.css'
import gyvHero from './assets/projects/gyv-hero.webp'
import rentainerHero from './assets/projects/rentainer-hero.webp'
import teppackHero from './assets/projects/teppack-hero.webp'
import criadorDashboard from './assets/projects/criador-dashboard-demo.webp'
import juanitaAbout from './assets/about/juanita-escobar-about.png'
import { useLanguage } from './i18n/useLanguage.js'

const projectShared = [
  { image: rentainerHero, theme: 'rentainer', statusTone: 'live', externalUrl: 'https://rentainer.co/' },
  { image: gyvHero, theme: 'legal', statusTone: 'live', externalUrl: 'https://gyvjuridicos.com/' },
  { image: teppackHero, theme: 'teppack', statusTone: 'review' },
  { image: criadorDashboard, theme: 'criador', statusTone: 'development' },
]
const contactLinks = {
  linkedin: String(import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/juanitaer/').trim(),
  github: String(import.meta.env.VITE_GITHUB_URL || 'https://github.com/juanitaer').trim(),
  email: String(import.meta.env.VITE_CONTACT_EMAIL || '').trim(),
  whatsapp: String(import.meta.env.VITE_WHATSAPP_PHONE || '').replace(/\D/g, ''),
}

function contactLinkLabel(value, fallback) {
  if (!value) return fallback
  try {
    const url = new URL(value)
    return url.pathname.replace(/^\/+|\/+$/g, '') || url.hostname
  } catch {
    return value
  }
}

function ContactSocialIcon({ network }) {
  if (network === 'linkedin') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.37 3.5A2.12 2.12 0 1 1 5.36 7.74 2.12 2.12 0 0 1 5.37 3.5ZM3.54 9h3.65v11.5H3.54V9Zm5.88 0h3.5v1.57h.05c.49-.92 1.68-1.9 3.45-1.9 3.69 0 4.37 2.43 4.37 5.59v6.24h-3.65v-5.53c0-1.32-.02-3.02-1.84-3.02-1.85 0-2.13 1.44-2.13 2.92v5.63H9.42V9Z" /></svg>
  if (network === 'github') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.02-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.63.07-.62.07-.62 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.09a9.4 9.4 0 0 1 2.5.35c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10.18 10.18 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" /></svg>
  if (network === 'email') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.75 5h16.5A1.75 1.75 0 0 1 22 6.75v10.5A1.75 1.75 0 0 1 20.25 19H3.75A1.75 1.75 0 0 1 2 17.25V6.75A1.75 1.75 0 0 1 3.75 5Zm.2 2 8.05 5.6L20.05 7H3.95Zm16.05 10V9.13l-7.43 5.17a1 1 0 0 1-1.14 0L4 9.13V17h16Z" /></svg>
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.05 4.5A11.34 11.34 0 0 0 6.2 21.47L4.7 27l5.66-1.48A11.35 11.35 0 1 0 16.05 4.5Zm0 20.65a9.27 9.27 0 0 1-4.72-1.29l-.34-.2-3.36.88.9-3.27-.22-.34a9.28 9.28 0 1 1 7.74 4.22Zm5.09-6.94c-.28-.14-1.65-.81-1.9-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.9 1.09-.16.19-.33.21-.61.07-.28-.14-1.18-.43-2.24-1.38a8.41 8.41 0 0 1-1.55-1.93c-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.55-.47-.48-.64-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.37s1.02 2.75 1.16 2.94c.14.19 2 3.06 4.85 4.29.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.12.55-.08 1.65-.68 1.88-1.33.23-.65.23-1.21.16-1.33-.07-.12-.25-.19-.53-.33Z" /></svg>
}

function ContactChannel({ title, detail, href, network, ariaLabel, dark = false, external = true, available = false, availableLabel = '', unavailableLabel = '' }) {
  const Tag = href ? 'a' : 'article'
  const props = href
    ? { href, 'aria-label': ariaLabel, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
    : { 'aria-label': `${title}: ${unavailableLabel}` }

  return <Tag className={`contact-channel ${dark ? 'contact-channel--dark' : ''} ${href ? '' : 'is-unconfigured'}`} {...props}>
    <span className="contact-channel__icon"><ContactSocialIcon network={network} /></span>
    <span className="contact-channel__arrow" aria-hidden="true">↗</span>
    <span className="contact-channel__copy"><strong>{title}</strong><small>{detail}</small>{available && <em><i /> {availableLabel}</em>}</span>
  </Tag>
}

function CaseFile({ project, active = false, top = 0, compactTop = 0, onOpen }) {
  const openFromKeyboard = event => {
    if (!active && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      onOpen()
    }
  }
  return <article
    className={`case-file case-file--${project.theme} ${active ? 'is-active' : 'is-archived'}`}
    style={{ '--case-top': `${top}px`, '--case-top-compact': `${compactTop}px` }}
    aria-current={active ? 'true' : undefined}
    role={active ? undefined : 'button'}
    tabIndex={active ? undefined : 0}
    onClick={active ? undefined : onOpen}
    onKeyDown={openFromKeyboard}
  >
    {active && <span className="case-file__tab">{project.file}</span>}
    <header className="case-file__header">
      <span>{project.file}</span>
      <span className="case-file__category">{project.number} / {project.category}</span>
      <span className={`case-file__status ${active ? 'is-open' : ''}`}><i />{active ? project.openedLabel : project.archivedLabel}</span>
      <b aria-hidden="true">•••</b>
    </header>
    {active && <div className="case-file__content">
      <div className="case-file__copy">
        <span>{project.number} / {project.category}</span>
        <h3>{project.name}{project.title && <small>{project.title}</small>}</h3>
        <p>{project.description}</p>
        <div className="case-file__tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.externalUrl
          ? <a className="case-file__external-link" href={project.externalUrl} target="_blank" rel="noopener noreferrer" aria-label={project.externalLabel}>{project.cta} <i aria-hidden="true">↗</i></a>
          : <button type="button">{project.cta || 'VER CASO'} <i>↗</i></button>}
      </div>
      <div className="case-file__visual">
        <div className="case-file__desktop"><span aria-hidden="true"><i /><i /><i /></span><img src={project.image} alt={`${project.imageAlt} ${project.name}`} /></div>
      </div>
    </div>}
  </article>
}

function App() {
  const { language, setLanguage, t } = useLanguage()
  const deckProjects = t.projects.items.map((project, index) => ({ ...project, ...projectShared[index], openedLabel: t.projects.opened, archivedLabel: t.projects.archived, imageAlt: t.projects.imageAlt }))
  const contactProjectTypes = t.modal.types
  const stackTechnologies = t.stack.technologies
  const heroRef = useRef(null)
  const dialogRef = useRef(null)
  const mobileNavRef = useRef(null)
  const frameRef = useRef(0)
  const [activeProject, setActiveProject] = useState(0)
  const [expandedProject, setExpandedProject] = useState(0)
  const [mode, setMode] = useState('THINKING')
  const modeLabels = t.system.modes
  const [modalOpen, setModalOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [showWhatsAppFloat, setShowWhatsAppFloat] = useState(false)
  const [contactType, setContactType] = useState('SITIO WEB')
  const [contactErrors, setContactErrors] = useState({})

  useEffect(() => {
    const hero = heroRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hero || reduce) return undefined
    const move = (event) => {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(() => {
        const rect = hero.querySelector('.hero-stage').getBoundingClientRect()
        hero.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width - .5).toFixed(3)}`)
        hero.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height - .5).toFixed(3)}`)
      })
    }
    hero.addEventListener('pointermove', move, { passive: true })
    return () => { hero.removeEventListener('pointermove', move); cancelAnimationFrame(frameRef.current) }
  }, [])

  useEffect(() => {
    const nodes = [...document.querySelectorAll('[data-mode]')]
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
      if (entry.isIntersecting) setMode(entry.target.dataset.mode)
    }), { rootMargin: '-40% 0px -45% 0px' })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined
    const updateVisibility = () => {
      const contact = document.querySelector('#contact')
      const contactRect = contact?.getBoundingClientRect()
      const contactVisible = contactRect && contactRect.top < window.innerHeight && contactRect.bottom > 0
      setShowWhatsAppFloat(hero.getBoundingClientRect().bottom <= 0 && !contactVisible)
    }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  useEffect(() => {
    if (!modalOpen) return undefined
    const previousFocus = document.activeElement
    const handleKeydown = event => {
      if (event.key === 'Escape') setModalOpen(false)
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = [...dialogRef.current.querySelectorAll('button,input,textarea,[tabindex]:not([tabindex="-1"])')].filter(node => !node.disabled)
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKeydown)
    dialogRef.current?.querySelector('input')?.focus()
    return () => { document.removeEventListener('keydown', handleKeydown); previousFocus?.focus?.() }
  }, [modalOpen])

  useEffect(() => {
    if (!mobileNavOpen) return undefined
    const previousOverflow = document.body.style.overflow
    const closeOnEscape = event => {
      if (event.key === 'Escape') setMobileNavOpen(false)
    }
    const closeOnOutsideClick = event => {
      if (!mobileNavRef.current?.contains(event.target)) setMobileNavOpen(false)
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideClick)
    }
  }, [mobileNavOpen])

  const continueOnWhatsApp = event => {
    event.preventDefault()
    if (!contactLinks.whatsapp) return
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const company = String(form.get('company') || '').trim()
    const message = String(form.get('message') || '').trim()
    const errors = {}
    if (!name) errors.name = t.modal.errors.name
    if (!contactType) errors.type = t.modal.errors.type
    if (!message) errors.message = t.modal.errors.message
    setContactErrors(errors)
    if (Object.keys(errors).length) {
      const firstField = errors.name ? '[name="name"]' : errors.type ? '.contact-type-chip' : '[name="message"]'
      event.currentTarget.querySelector(firstField)?.focus()
      return
    }
    const lines = [
      `${t.modal.whatsappMessage.hello} ${name}.`,
      '',
      `${t.modal.whatsappMessage.interest} ${contactType}.`,
      ...(company ? ['', `${t.modal.whatsappMessage.company} ${company}.`] : []),
      '',
      t.modal.whatsappMessage.intro,
      message,
      '',
      t.modal.whatsappMessage.closing
    ]
    const whatsappUrl = `https://wa.me/${contactLinks.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return <>
    <header className={`site-header ${mobileNavOpen ? 'is-menu-open' : ''}`} ref={mobileNavRef}>
      <a className="brand" href="#inicio" onClick={() => setMobileNavOpen(false)}><picture><source media="(max-width: 1023px)" srcSet="/brand/juanita-monogram.png" /><img src="/brand/juanita-logo-horizontal.png" alt={t.nav.brandAlt} /></picture></a>
      <span className="header-status"><i /> {t.nav.availability}</span>
      <nav className="desktop-nav" aria-label={t.nav.desktopLabel}><a href="#work">{t.nav.projects}</a><a href="#services">{t.nav.services}</a><a href="#about">{t.nav.about}</a></nav>
      <div className="language-switcher language-switcher--desktop" aria-label={t.nav.language}><button className={language === 'es' ? 'is-active' : ''} type="button" onClick={() => setLanguage('es')}>ES</button><i>/</i><button className={language === 'en' ? 'is-active' : ''} type="button" onClick={() => setLanguage('en')}>EN</button></div>
      <button className="header-cta" onClick={() => setModalOpen(true)}>{t.nav.talk} ↗</button>
      <button className="mobile-nav-toggle" type="button" aria-label={mobileNavOpen ? t.nav.close : t.nav.open} aria-expanded={mobileNavOpen} aria-controls="mobile-navigation" onClick={() => setMobileNavOpen(open => !open)}>{mobileNavOpen ? <X /> : <Menu />}</button>
      <div className="mobile-nav-panel" id="mobile-navigation" aria-hidden={!mobileNavOpen}>
        <nav aria-label={t.nav.mobileLabel}><a href="#work" onClick={() => setMobileNavOpen(false)}>{t.nav.projects}</a><a href="#services" onClick={() => setMobileNavOpen(false)}>{t.nav.services}</a><a href="#about" onClick={() => setMobileNavOpen(false)}>{t.nav.about}</a></nav>
        <div className="mobile-nav-panel__actions"><button type="button" onClick={() => { setMobileNavOpen(false); setModalOpen(true) }}>{t.nav.talk}</button><span><i /> {t.nav.availability}</span><div className="language-switcher language-switcher--mobile"><small>{t.nav.language}</small><button className={language === 'es' ? 'is-active' : ''} type="button" onClick={() => setLanguage('es')}>{t.nav.spanish}</button><i>/</i><button className={language === 'en' ? 'is-active' : ''} type="button" onClick={() => setLanguage('en')}>{t.nav.english}</button></div></div>
      </div>
    </header>
    <aside className="current-mode" aria-hidden="true"><span>{t.system.currentMode}</span><b>{modeLabels[mode]}</b></aside>
    <main>
      <section className="hero-wrap" id="inicio" ref={heroRef} data-mode="THINKING">
        <div className="hero-stage">
          <div className="digital-grid" />
          <div className="hero-editorial">
            <p className="hero-kicker">{t.hero.kicker}</p>
            <h1 aria-label={t.hero.title.join(' ')}><span>{t.hero.title[0]}</span><em className="display-outline-accent" data-text={t.hero.title[1]}>{t.hero.title[1]}</em><em className="display-outline-accent" data-text={t.hero.title[2]}>{t.hero.title[2]}</em></h1>
            <p className="hero-copy">{t.hero.copy}</p>
            <div className="hero-actions">
              <a className="hero-command" href="#work"><small>01</small><span>{t.hero.projects}</span><i aria-hidden="true">→</i></a>
              <button className="hero-project-cta" onClick={() => setModalOpen(true)}><i className="hero-project-cta__signal" aria-hidden="true" /><span><strong>{t.hero.projectCta}</strong></span></button>
            </div>
            <div className="hero-micro-system" aria-label={t.hero.techLabel}><span><i /><i /><i /></span><strong>{t.hero.techLabel}</strong><span className="hero-micro-system__items">{t.hero.techItems}</span></div>
          </div>

          <div className="hero-signals" aria-label={t.hero.signalsLabel}>
            {t.hero.cards.map((card, index) => <article className={`signal-card signal-card--${['rentainer','gv','teppack','criador'][index]}`} key={card.case}>
              <header><span>{card.case}</span><b><i />{card.status}</b></header>
              <div className="signal-card__metric"><strong>{card.metric}</strong><span>{card.label}</span></div>
              <div className="signal-card__chips">{card.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
              <ul className="signal-card__bullets">{card.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
              <footer><small>{card.footer}</small><i aria-hidden="true">↗</i></footer>
            </article>)}
          </div>
          <div className="transition-line" />
        </div>
      </section>

      <div className="hero-projects-divider" aria-label={t.hero.dividerLabel}>
        <div className="hero-projects-divider__line" aria-hidden="true" />
        <div className="hero-projects-divider__marquee">
          <div className="hero-projects-divider__track">
            <div className="hero-projects-divider__set">{t.hero.divider.map(item => <Fragment key={item}><span>{item}</span><i /></Fragment>)}</div>
            <div className="hero-projects-divider__set" aria-hidden="true">{t.hero.divider.map(item => <Fragment key={item}><span>{item}</span><i /></Fragment>)}</div>
          </div>
        </div>
      </div>

      <section className="projects-deck" id="work" data-mode="DESIGNING">
        <div className="projects-deck__left">
          <header className="projects-deck__intro">
            <span>{t.projects.eyebrow}</span>
            <h2><b>{t.projects.title[0]}</b><em>{t.projects.title[1]}</em></h2>
            <small>{t.projects.system}</small>
            <p>{t.projects.intro}</p>
          </header>
          <aside className="project-inspector" aria-label={t.projects.inspectorLabel}>
            <span className="project-inspector__eyebrow">{t.projects.activeDetail}</span>
            <dl key={deckProjects[activeProject].id}>
              <div><dt>{t.projects.fields.case}</dt><dd>{deckProjects[activeProject].file}</dd></div>
              <div><dt>{t.projects.fields.type}</dt><dd>{deckProjects[activeProject].category}</dd></div>
              <div><dt>{t.projects.fields.status}</dt><dd className={`is-${deckProjects[activeProject].statusTone}`}><i />{deckProjects[activeProject].projectStatus}</dd></div>
              <div><dt>{t.projects.fields.focus}</dt><dd>{deckProjects[activeProject].focus}</dd></div>
              <div><dt>{t.projects.fields.role}</dt><dd>{deckProjects[activeProject].role}</dd></div>
              <div><dt>{t.projects.fields.stack}</dt><dd>{deckProjects[activeProject].stack}</dd></div>
            </dl>
          </aside>
        </div>
        <div className="projects-deck__cases">
          <div className="case-index" aria-label={t.projects.listLabel}>
            {deckProjects.map((project, index) => <div className="case-index__item" key={project.id}>
              <button className={`case-index__row case-index__row--${project.theme} ${index === expandedProject ? 'is-open' : 'is-archived'}`} type="button" aria-current={index === activeProject ? 'true' : undefined} aria-expanded={index === expandedProject} aria-controls={`case-panel-${project.id}`} onClick={() => { setActiveProject(index); setExpandedProject(current => current === index ? null : index) }}>
                <i className="case-index__icon" aria-hidden="true">⌁</i>
                <span className="case-index__file">{project.file}</span>
                <span className="case-index__number">{project.number}</span>
                <span className="case-index__type">{project.category}</span>
                <strong>{project.name}{project.title ? ` ${project.title}` : ''}</strong>
                <span className="case-index__summary">{project.summary}</span>
                <span className={`case-index__status is-${project.statusTone}`}><i />{project.rowStatus}</span>
                <span className="case-index__action">{index === expandedProject ? t.projects.close : t.projects.open}</span>
              </button>
              <div className={`case-index__expanded ${index === expandedProject ? 'is-open' : ''}`} id={`case-panel-${project.id}`} aria-hidden={index !== expandedProject} inert={index !== expandedProject}>
                <div className="case-index__expanded-inner"><CaseFile project={project} active top={0} compactTop={0} onOpen={() => setActiveProject(index)} /></div>
              </div>
            </div>)}
          </div>
        </div>
      </section>

      <section className="services-brainstorm" id="services" data-mode="THINKING">
        <div className="services-brainstorm__stage services-brainstorm-stage">
          <div className="services-orbit" aria-hidden="true">
            <svg className="services-orbit__map" viewBox="0 0 1480 780" preserveAspectRatio="none">
              <path className="services-orbit__link services-orbit__link--web" d="M623 273 L535 282" />
              <path className="services-orbit__link services-orbit__link--landing services-orbit__link--dashed" d="M857 273 L945 282" />
              <path className="services-orbit__link services-orbit__link--redesign services-orbit__link--dashed" d="M575 390 L410 390" />
              <path className="services-orbit__link services-orbit__link--commerce" d="M905 390 L1070 390" />
              <path className="services-orbit__link services-orbit__link--product" d="M623 507 L535 498" />
              <path className="services-orbit__link services-orbit__link--support services-orbit__link--dashed" d="M857 507 L945 498" />
              <path className="services-orbit__terminal services-orbit__terminal--web" d="M565 279 L535 282" />
              <path className="services-orbit__terminal services-orbit__terminal--landing" d="M915 279 L945 282" />
              <path className="services-orbit__terminal services-orbit__terminal--redesign" d="M440 390 L410 390" />
              <path className="services-orbit__terminal services-orbit__terminal--commerce" d="M1040 390 L1070 390" />
              <path className="services-orbit__terminal services-orbit__terminal--product" d="M565 501 L535 498" />
              <path className="services-orbit__terminal services-orbit__terminal--support" d="M915 501 L945 498" />
              <path className="services-orbit__arc" d="M525 390 A215 215 0 0 1 740 175" />
              <path className="services-orbit__arc services-orbit__arc--dashed" d="M740 110 A280 280 0 0 1 1020 390" />
              <path className="services-orbit__arc" d="M1075 390 A335 335 0 0 1 740 725" />
              <circle className="services-orbit__node services-orbit__node--web" cx="535" cy="282" r="3" />
              <circle className="services-orbit__node services-orbit__node--landing" cx="945" cy="282" r="3" />
              <circle className="services-orbit__node services-orbit__node--redesign" cx="410" cy="390" r="3" />
              <circle className="services-orbit__node services-orbit__node--commerce" cx="1070" cy="390" r="3" />
              <circle className="services-orbit__node services-orbit__node--product" cx="535" cy="498" r="3" />
              <circle className="services-orbit__node services-orbit__node--support" cx="945" cy="498" r="3" />
            </svg>
            <span className="services-orbit__chip services-orbit__chip--one" />
            <span className="services-orbit__chip services-orbit__chip--two" />
            <span className="services-orbit__cross services-orbit__cross--one">+</span>
            <span className="services-orbit__cross services-orbit__cross--two">+</span>
            <span className="services-orbit__micro-label">{t.services.map}</span>
          </div>
          <div className="services-core">
            <span className="services-core__eyebrow">{t.services.eyebrow}</span>
            <strong className="services-core__label">{t.services.label}</strong>
            <span className="services-core__status"><i /> {t.services.status}</span>
            <h2>{t.services.title[0]}<span className="services-core__mobile-break"><br /></span> {t.services.title[1]}<span className="services-core__mobile-break"><br /></span> <em>{t.services.title[2]}</em></h2>
            <p>{t.services.subcopy[0]}<br />{t.services.subcopy[1]}<br />{t.services.subcopy[2]}</p>
            <span className="services-core__dots" aria-hidden="true"><i /><i /><i /></span>
          </div>
          {t.services.items.map((service, index) => <article className={`services-slot services-slot--${['web','landing','commerce','redesign','product','support'][index]} services-slot--designed`} key={service.case}>
            <span className="services-slot__case">{service.case}</span><span className="services-slot__action" aria-hidden="true">↗</span>
            <h3>{service.title}</h3><p>{service.copy}</p><strong className="services-slot__benefit">↗ <span>{service.benefit}</span></strong>
            <div className="services-slot__chips">{service.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
          </article>)}
        </div>
        <div className="services-brainstorm__closing">
          <div className="services-brainstorm__focus"><i /> <span><b>{t.services.focus}</b>{t.services.focusItems}</span></div>
          <button className="services-commercial-cta" type="button" onClick={() => setModalOpen(true)}>
            <span className="services-commercial-cta__status"><i /> {t.services.ready}</span>
            <strong>{t.services.cta[0]}<br />{t.services.cta[1]}</strong>
            <b aria-hidden="true">↗</b>
          </button>
        </div>
      </section>

      <section className="manifesto process-manifesto" id="process" data-mode="THINKING">
        <span className="process-manifesto__label">{t.process.eyebrow}</span>
        <h2>
          <span>{t.process.title[0]}</span>
          <em>{t.process.title[1]}</em>
        </h2>
        <div className="process-manifesto__divider" aria-hidden="true" />
        <div className="process-manifesto__flow" aria-label={t.process.aria}>
          <article className="process-manifesto__step">
            <span className="process-manifesto__icon" aria-hidden="true">
              <Search />
            </span>
            <h3>{t.process.steps[0][0]}</h3>
            <p>{t.process.steps[0][1]}</p>
          </article>
          <i className="process-manifesto__arrow" aria-hidden="true"><ArrowRight /></i>
          <article className="process-manifesto__step">
            <span className="process-manifesto__icon" aria-hidden="true">
              <PanelsTopLeft />
            </span>
            <h3>{t.process.steps[1][0]}</h3>
            <p>{t.process.steps[1][1]}</p>
          </article>
          <i className="process-manifesto__arrow" aria-hidden="true"><ArrowRight /></i>
          <article className="process-manifesto__step">
            <span className="process-manifesto__icon" aria-hidden="true">
              <PenTool />
            </span>
            <h3>{t.process.steps[2][0]}</h3>
            <p>{t.process.steps[2][1]}</p>
          </article>
          <i className="process-manifesto__arrow" aria-hidden="true"><ArrowRight /></i>
          <article className="process-manifesto__step">
            <span className="process-manifesto__icon" aria-hidden="true"><CodeXml /></span>
            <h3>{t.process.steps[3][0]}</h3>
            <p>{t.process.steps[3][1]}</p>
          </article>
          <i className="process-manifesto__arrow" aria-hidden="true"><ArrowRight /></i>
          <article className="process-manifesto__step process-manifesto__launch">
            <span className="process-manifesto__icon" aria-hidden="true"><Rocket /></span>
            <h3><span>{t.process.steps[4][0]}</span><span>{t.process.steps[4][1]}</span></h3>
          </article>
        </div>
      </section>

      <section className="about about-editorial" id="about" data-mode="DESIGNING">
        <div className="about-editorial__inner">
          <div className="about-editorial__content">
            <span className="about-editorial__eyebrow">{t.about.eyebrow}</span>
            <h2>{t.about.title[0]}<br />{t.about.title[1]}<br /><em>{t.about.title[2]}</em></h2>
            <p className="about-editorial__copy">{t.about.copy}</p>
            <div className="about-capabilities">
              <article>
                <span><Monitor aria-hidden="true" /></span>
                <h3>{t.about.capabilities[0][0]}</h3>
                <p>{t.about.capabilities[0][1]}</p>
              </article>
              <article>
                <span><Workflow aria-hidden="true" /></span>
                <h3>{t.about.capabilities[1][0]}</h3>
                <p>{t.about.capabilities[1][1]}</p>
              </article>
              <article>
                <span><Code2 aria-hidden="true" /></span>
                <h3>{t.about.capabilities[2][0]}</h3>
                <p>{t.about.capabilities[2][1]}</p>
              </article>
            </div>
            <div className="about-editorial__closing">
              <Sparkles aria-hidden="true" />
              <strong>{t.about.closing} <em>{t.about.closingAccent}</em></strong>
              <p>{t.about.closingCopy}</p>
            </div>
          </div>
          <div className="about-editorial__portrait">
            <div className="about-editorial__nodes" aria-hidden="true"><i /><i /><i /></div>
            <div className="about-editorial__photo"><img src={juanitaAbout} alt={t.about.photoAlt} /></div>
            <aside className="about-editorial__microcard">
              <span><i /> {t.about.micro}</span>
              <p>{t.about.microCopy}</p>
              <hr />
              <strong>{t.about.microStrong[0]}<br />{t.about.microStrong[1]}</strong>
            </aside>
          </div>
        </div>
      </section>

      <section className="stack stack-simple" id="technologies" data-mode="BUILDING">
        <div className="stack-simple__inner">
          <span className="stack-simple__eyebrow">{t.stack.eyebrow}</span>
          <div className="stack-simple__intro">
            <h2>{t.stack.title}</h2>
            <p>{t.stack.copy}</p>
          </div>
          <div className="stack-simple__technologies" aria-label={t.stack.aria}>
            {stackTechnologies.map((item, index) => (
              <span className={['REACT', 'JAVASCRIPT', 'NODE.JS', 'POSTGRESQL'].includes(item) ? 'is-accent' : ''} key={item}>
                {item}{index < stackTechnologies.length - 1 && <i aria-hidden="true">·</i>}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact" data-mode="SHIPPING">
        <div className="contact__inner">
          <header className="contact__system-meta">
            <span>{t.contact.eyebrow}</span>
            <span>{t.contact.meta}</span>
          </header>
          <div className="contact__headline">
            <h2>{t.contact.title}</h2>
            <button className="contact-trigger" type="button" aria-label={t.contact.action} onClick={() => setModalOpen(true)}><span className="contact-trigger__layered display-outline-accent" data-text={t.contact.action}>{t.contact.action}</span><i aria-hidden="true"><ArrowUpRight /></i></button>
            <p>{t.contact.copy} <strong>{t.contact.copyStrong}</strong></p>
          </div>
          <div className="contact__channels" aria-label={t.contact.channelsAria}>
            <ContactChannel title={t.contact.linkedin} detail={contactLinkLabel(contactLinks.linkedin, t.contact.unconfigured)} href={contactLinks.linkedin} network="linkedin" ariaLabel={t.contact.linkedinAria} unavailableLabel={t.contact.unconfigured} />
            <ContactChannel title={t.contact.github} detail={contactLinkLabel(contactLinks.github, t.contact.unconfigured)} href={contactLinks.github} network="github" ariaLabel={t.contact.githubAria} unavailableLabel={t.contact.unconfigured} />
            <ContactChannel title={t.contact.email} detail={contactLinks.email || t.contact.unconfigured} href={contactLinks.email ? `mailto:${contactLinks.email}` : ''} network="email" ariaLabel={t.contact.emailAria} external={false} unavailableLabel={t.contact.unconfigured} />
            <ContactChannel title={t.contact.whatsapp} detail={contactLinks.whatsapp ? t.contact.direct : t.contact.unconfigured} href={contactLinks.whatsapp ? `https://wa.me/${contactLinks.whatsapp}` : ''} network="whatsapp" ariaLabel={t.contact.whatsappAria} dark available={Boolean(contactLinks.whatsapp)} availableLabel={t.contact.available} unavailableLabel={t.contact.unconfigured} />
          </div>
          <button className="contact__primary-action" type="button" onClick={() => setModalOpen(true)}><span>{t.contact.talk}</span><i aria-hidden="true">↗</i></button>
          <div className="contact__availability"><i aria-hidden="true" /> {t.contact.availability}</div>
        </div>
      </section>
    </main>
    <footer>
      <div className="footer-authorship">
        <strong>{t.footer.authorship}</strong>
        <span>{t.footer.signature}</span>
      </div>
      <div className="footer-legal">
        <span className="footer-brand"><img src="/brand/juanita-monogram.png" alt={t.nav.brandAlt} /></span>
        <span>{t.footer.text}</span>
        <span>{t.footer.copyright}</span>
      </div>
    </footer>
    {contactLinks.whatsapp && <a className={`whatsapp-float ${showWhatsAppFloat ? 'is-visible' : ''}`} href={`https://wa.me/${contactLinks.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={t.footer.whatsappAria}>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.05 4.5A11.34 11.34 0 0 0 6.2 21.47L4.7 27l5.66-1.48A11.35 11.35 0 1 0 16.05 4.5Zm0 20.65a9.27 9.27 0 0 1-4.72-1.29l-.34-.2-3.36.88.9-3.27-.22-.34a9.28 9.28 0 1 1 7.74 4.22Zm5.09-6.94c-.28-.14-1.65-.81-1.9-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.9 1.09-.16.19-.33.21-.61.07-.28-.14-1.18-.43-2.24-1.38a8.41 8.41 0 0 1-1.55-1.93c-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.55-.47-.48-.64-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.37s1.02 2.75 1.16 2.94c.14.19 2 3.06 4.85 4.29.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.12.55-.08 1.65-.68 1.88-1.33.23-.65.23-1.21.16-1.33-.07-.12-.25-.19-.53-.33Z" /></svg>
      <span>{t.footer.whatsapp.split('\n')[0]}<br />{t.footer.whatsapp.split('\n')[1]}</span>
    </a>}
    {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setModalOpen(false) }}>
      <div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-description" ref={dialogRef}>
        <button className="modal-close" type="button" onClick={() => setModalOpen(false)} aria-label={t.modal.close}>×</button>
        <span className="contact-modal__eyebrow">{t.modal.eyebrow}</span>
        <h2 id="modal-title">{t.modal.title}</h2>
        <p id="modal-description">{t.modal.description}</p>
        <div className="contact-flow" aria-label={t.modal.eyebrow}><b>{t.modal.flow[0]}</b><i>→</i><span>{t.modal.flow[1]}</span><i>→</i><span>{t.modal.flow[2]}</span></div>
        <form onSubmit={continueOnWhatsApp} noValidate>
          <div className="contact-field">
            <label htmlFor="contact-name">{t.modal.name}</label>
            <input id="contact-name" type="text" name="name" autoComplete="name" placeholder={t.modal.namePlaceholder} aria-invalid={Boolean(contactErrors.name)} aria-describedby={contactErrors.name ? 'contact-name-error' : undefined} onInput={() => setContactErrors(current => ({ ...current, name: undefined }))} />
            {contactErrors.name && <small className="contact-error" id="contact-name-error">{contactErrors.name}</small>}
          </div>
          <div className="contact-field">
            <label htmlFor="contact-company">{t.modal.company} <em>{t.modal.optional}</em></label>
            <input id="contact-company" type="text" name="company" autoComplete="organization" placeholder={t.modal.companyPlaceholder} />
          </div>
          <fieldset className="contact-type">
            <legend>{t.modal.needs}</legend>
            <div>{contactProjectTypes.map(type => <button className={`contact-type-chip ${contactType === type ? 'is-selected' : ''}`} type="button" aria-pressed={contactType === type} onClick={() => { setContactType(type); setContactErrors(current => ({ ...current, type: undefined })) }} key={type}>{type}</button>)}</div>
            {contactErrors.type && <small className="contact-error">{contactErrors.type}</small>}
          </fieldset>
          <div className="contact-field">
            <label htmlFor="contact-message">{t.modal.message}</label>
            <textarea id="contact-message" name="message" rows="3" placeholder={t.modal.messagePlaceholder} aria-invalid={Boolean(contactErrors.message)} aria-describedby={contactErrors.message ? 'contact-message-error' : undefined} onInput={() => setContactErrors(current => ({ ...current, message: undefined }))} />
            {contactErrors.message && <small className="contact-error" id="contact-message-error">{contactErrors.message}</small>}
          </div>
          <div className="contact-direct"><span><i /> {t.modal.direct}</span><strong>{t.modal.whatsapp}</strong><small>{t.modal.noForms}</small></div>
          <button className="contact-whatsapp" type="submit" disabled={!contactLinks.whatsapp}><i aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16.05 4.5A11.34 11.34 0 0 0 6.2 21.47L4.7 27l5.66-1.48A11.35 11.35 0 1 0 16.05 4.5Zm0 20.65a9.27 9.27 0 0 1-4.72-1.29l-.34-.2-3.36.88.9-3.27-.22-.34a9.28 9.28 0 1 1 7.74 4.22Zm5.09-6.94c-.28-.14-1.65-.81-1.9-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.9 1.09-.16.19-.33.21-.61.07-.28-.14-1.18-.43-2.24-1.38a8.41 8.41 0 0 1-1.55-1.93c-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.55-.47-.48-.64-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.37s1.02 2.75 1.16 2.94c.14.19 2 3.06 4.85 4.29.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.12.55-.08 1.65-.68 1.88-1.33.23-.65.23-1.21.16-1.33-.07-.12-.25-.19-.53-.33Z" /></svg></i><span>{contactLinks.whatsapp ? t.modal.continue : t.contact.unconfigured}</span><b aria-hidden="true">↗</b></button>
          <p className="contact-trust">{t.modal.trust}</p>
        </form>
      </div>
    </div>}
  </>
}
export default App
