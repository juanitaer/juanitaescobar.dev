# juanitaescobar.dev

Professional bilingual portfolio built to showcase web development and digital product work.

**Live portfolio:** [juanitaescobar.dev](https://juanitaescobar.dev)

## Overview

This portfolio presents my work as a Full Stack Developer through an English and Spanish experience focused on custom websites and digital products. It brings together selected project case studies, service presentation, UX/UI decisions, frontend implementation, and a direct contact flow.

The product is structured as a responsive single-page experience with language-aware routes, reusable content dictionaries, project narratives, and production-oriented technical SEO.

## Highlights

- Spanish and English experience with `/es` and `/en` routes
- Custom locale and React context system for internationalization
- Responsive implementation across desktop, tablet, and mobile layouts
- Selected project case studies and service presentation
- Contact flow with email and WhatsApp integration
- Route-aware titles, descriptions, canonical URLs, and `hreflang` metadata
- Open Graph and Twitter card metadata
- Generated `robots.txt` and bilingual XML sitemap
- Production deployment at [juanitaescobar.dev](https://juanitaescobar.dev)

## Featured case studies

The portfolio presents selected work for:

- Criador
- Rentainer
- G&V Consultores Jurídicos
- TEPPACK

These projects are documented as portfolio case studies. This repository does **not** contain their private source code, credentials, databases, internal documentation, or proprietary business logic.

## Tech stack

- React 19
- JavaScript
- Vite 8
- CSS
- Lucide React

Internationalization is implemented with a custom locale dictionary and React context system rather than an external i18n dependency.

## Local development

```bash
git clone https://github.com/juanitaer/juanitaescobar.dev.git
cd juanitaescobar.dev
npm install
npm run dev
```

Create a local environment file when contact or production URL configuration is required. Environment files are intentionally excluded from version control.

Contact details are provided through environment variables. Copy `.env.example` to a local environment file and replace its placeholders without committing personal contact values.

## Production build

```bash
npm run build
```

The build generates the production bundle and SEO support files in `dist/`.

## Links

- [Portfolio](https://juanitaescobar.dev)
- [LinkedIn](https://linkedin.com/in/juanitaer)

## About this repository

This repository contains the source code for the portfolio itself. Brand content, project imagery, copy, and third-party assets remain subject to their respective rights. No open-source license is granted unless one is added explicitly in the future.

Client names, trademarks and visual materials shown in this portfolio belong to their respective owners and are included solely to document my role and project work. Client source code is not included in this repository.

---

### Español

Portafolio profesional bilingüe de Juanita Escobar, desarrollado para presentar proyectos web y productos digitales. Los proyectos incluidos se muestran como casos de estudio; su código privado y la información interna de clientes no forman parte de este repositorio.
