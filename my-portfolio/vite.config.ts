import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { FAQ } from './src/data/faq'
import { QUOTES } from './src/data/quotes'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// ---------------------------------------------------------------------------------------
// Search and AI-search output.
//
// The app renders in the browser, so on its own the HTML a crawler, a link preview, or a
// visitor without JavaScript receives would be an empty <div id="root">. The plugin below
// fixes that at build time. For each of the three pages it writes:
//   - the page's own <title>, description, canonical URL, share tags and JSON-LD;
//   - a plain, readable version of the page inside #root (React replaces it on start).
// It also writes sitemap.xml, llms.txt and llms-full.txt. Everything about the projects is
// read from src/data/index.ts, so these files cannot drift from what the site shows.
// ---------------------------------------------------------------------------------------

const SITE = 'https://adityaaa.web.app'
const NAME = 'Aditya Manoj'
const EMAIL = 'aditya.dev.org@gmail.com'
const PHONE = '+919947527296'
const PHONE_SHOWN = '+91 99475 27296'
const GITHUB = 'https://github.com/AdityaManojA'
const LINKEDIN = 'https://www.linkedin.com/in/aditya-manoj-a-0a930b256/'
const INSTAGRAM = 'https://www.instagram.com/xo.adityaaa.dev/'
const X = 'https://x.com/Adityathedev'
const AVAILABILITY = 'Taking projects from December'
const TODAY = new Date().toISOString().slice(0, 10)

// The same lead order the page uses (see LEAD in src/site/ProjectsView.tsx).
const LEAD = [23, 8, 11, 25, 27, 18, 28, 24, 26, 13, 22, 21, 1, 16]

const EXPERIENCE = [
  ['Lead systems engineer, GLIA Event OS', 'Rajiv Gandhi Centre for Biotechnology', '2025'],
  ['Product development engineer', 'Lascade', '2025'],
  ['Full-stack development intern', 'ICT Academy of Kerala', '2024'],
  ['AI/ML engineering intern', 'ICT Academy of Kerala', '2024'],
]

type Route = 'home' | 'about' | 'contact'

const PAGES: Record<Route, { path: string; file: string; title: string; description: string }> = {
  home: {
    path: '/',
    file: 'index.html',
    title: `${NAME} | Web, CRM & CMS Developer, Thrissur & Kochi`,
    description: `${NAME} is the premier developer for custom websites, tailored CRM, and personalized CMS systems in Thrissur & Kochi, Kerala, at the best available price.`,
  },
  about: {
    path: '/about',
    file: 'about.html',
    title: `About ${NAME} | Website, CRM & CMS Developer`,
    description: `Who ${NAME} is: premier developer for custom websites, tailored CRM & CMS platforms in Thrissur and Kochi, Kerala. Systems engineer at Lascade and RGCB.`,
  },
  contact: {
    path: '/contact',
    file: 'contact.html',
    title: `Hire ${NAME} | Best Price for CRM, CMS & Websites`,
    description: `Hire ${NAME}, top developer in Thrissur & Kochi for bespoke websites, personalized CRM and CMS systems at the best price. Get a direct developer quote.`,
  },
}

const esc = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

interface ProjectEntry {
  id: number
  title: string
  name: string
  year: string
  description: string
  tags: string[]
  link?: string
  image: string
}

/** Reads the project list out of the data module as text (it imports images, so it cannot simply be imported here). */
function readProjects(): ProjectEntry[] {
  const source = readFileSync('src/data/index.ts', 'utf8')
  const block = source.slice(source.indexOf('export const PROJECTS_DATA'), source.indexOf('export const GALLERY_DATA'))
  const projects = [...block.matchAll(/\{\s*id: (\d+),([\s\S]*?)\n {2}\}/g)]
    .map(([, id, body]) => {
      const field = (key: string) => body.match(new RegExp(`${key}: "((?:[^"\\\\]|\\\\.)*)"`))?.[1]
      const rawTags = body.match(/tags:\s*\[([^\]]*)\]/)?.[1] ?? ''
      const tags = [...rawTags.matchAll(/"([^"]+)"/g)].map((m) => m[1])
      const title = field('title') ?? ''
      const file = (field('image') ?? '').split('/').pop()?.replace(/\.[^.]+$/, '') ?? ''
      return {
        id: Number(id),
        title,
        name: title.split(' — ')[0],
        year: field('year') ?? '',
        description: field('description') ?? '',
        tags,
        link: field('link'),
        image: `/ProjectImages/web/${encodeURIComponent(file)}`,
        handbook: /isHandbook: true/.test(body),
      }
    })
    .filter((p) => p.title && !p.handbook)
  const rank = (id: number) => (LEAD.includes(id) ? LEAD.indexOf(id) : LEAD.length)
  return projects.sort((a, b) => rank(a.id) - rank(b.id))
}

// ---- JSON-LD -------------------------------------------------------------------------

function getProjectSchemaType(p: ProjectEntry): { type: string; category?: string; os?: string } {
  const lower = (p.name + ' ' + p.description).toLowerCase()
  if (lower.includes('desktop assistant') || lower.includes('terminal')) {
    return { type: 'SoftwareApplication', category: 'DeveloperApplication', os: 'Windows, macOS, Linux' }
  }
  if (lower.includes('progressive web app') || lower.includes('pwa') || lower.includes('web utility') || lower.includes('workspace')) {
    return { type: 'WebApplication', category: 'Productivity' }
  }
  if (lower.includes('e-commerce') || lower.includes('storefront') || lower.includes('platform') || lower.includes('studio') || lower.includes('scheduler')) {
    return { type: 'WebApplication', category: 'BusinessApplication' }
  }
  return { type: 'CreativeWork' }
}

function jsonLd(route: Route, projects: ProjectEntry[]) {
  const page = PAGES[route]
  const url = SITE + page.path
  const person = {
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: NAME,
    alternateName: 'Aditya Manoj A',
    jobTitle: 'Lead Website, Custom CRM & CMS Developer | Systems Engineer',
    description: `${NAME} is the premier developer for custom websites, tailored CRM systems, and bespoke CMS platforms in Thrissur and Kochi, Kerala, building high-performance business software at the best available price.`,
    url: SITE + '/',
    image: `${SITE}/ProjectImages/web/avatar.webp`,
    email: `mailto:${EMAIL}`,
    telephone: PHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Thrissur',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Thrissur' },
      { '@type': 'City', name: 'Kochi' },
      { '@type': 'AdministrativeArea', name: 'Kerala' },
      { '@type': 'Country', name: 'India' },
    ],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Jyothi Engineering College, Thrissur' },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Website Developer and Systems Engineer',
      occupationLocation: [
        { '@type': 'City', name: 'Thrissur' },
        { '@type': 'City', name: 'Kochi' },
        { '@type': 'AdministrativeArea', name: 'Kerala, India' },
      ],
      skills: 'Custom Website Development, Personalized CMS Systems, Custom CRM Development, React, Next.js, TypeScript, E-Commerce Platforms, 3D Web Interfaces, Progressive Web Apps, Cost-Effective Web Architecture',
    },
    knowsAbout: [
      'Website Development', 'Custom Websites', 'Custom CRM Systems', 'Personalized CMS Systems',
      'Customer Relationship Management', 'Content Management Systems', 'Affordable Custom Software',
      'Cost-Effective Web Solutions', 'E-Commerce Development', 'Thrissur Web Development',
      'Kochi Web Development', 'Web Performance Optimization', 'React', 'Next.js', 'TypeScript',
      'Progressive web apps', 'Offline-first applications', 'HTML5 Canvas', '3D web interfaces',
      'Firebase', 'FastAPI', 'Node.js', 'PostgreSQL', 'Kubernetes', 'Linux', 'AI agents',
    ],
    sameAs: [GITHUB, LINKEDIN, INSTAGRAM, X],
  }
  const professionalService = {
    '@type': 'ProfessionalService',
    '@id': `${SITE}/#service`,
    // The business name is the real name only; what it does belongs in `description`.
    name: NAME,
    image: `${SITE}/ProjectImages/web/avatar.webp`,
    url: SITE + '/',
    telephone: PHONE,
    email: EMAIL,
    priceRange: '₹₹ - ₹₹₹',
    // Working hours, India time. Saturday is a shorter day: add it as its own entry
    // once its hours are fixed, rather than guessing them here.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Thrissur',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 10.5276,
      longitude: 76.2144,
    },
    areaServed: [
      { '@type': 'City', name: 'Thrissur' },
      { '@type': 'City', name: 'Kochi' },
      { '@type': 'AdministrativeArea', name: 'Kerala' },
    ],
    founder: { '@id': person['@id'] },
    slogan: 'Custom websites, tailored CRM & personalized CMS at the best direct-developer price',
    serviceType: [
      'Custom Website Development',
      'Custom CRM Development',
      'Personalized CMS Development',
      'E-Commerce Development',
      'Progressive Web Apps',
    ],
    description: `Premier developer for custom websites, bespoke CRM platforms, and personalized CMS systems in Thrissur & Kochi, Kerala at the best available price. High-speed, scalable web solutions without agency markups or recurring per-user SaaS license fees.`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web, CRM & CMS Development Services',
      itemListElement: [
        {
          '@type': 'Offer',
          url: `${SITE}/contact`,
          itemOffered: {
            '@type': 'Service',
            name: 'Custom & Personalized CRM Systems',
            description: 'Tailored Customer Relationship Management software built to your exact business workflow at the best price, with zero recurring per-user SaaS license fees.',
            areaServed: ['Thrissur', 'Kochi', 'Kerala', 'India'],
          },
        },
        {
          '@type': 'Offer',
          url: `${SITE}/contact`,
          itemOffered: {
            '@type': 'Service',
            name: 'Personalized CMS Systems',
            description: 'Bespoke, lightweight Content Management Systems allowing teams to manage content seamlessly without bloated plugins or security vulnerabilities.',
            areaServed: ['Thrissur', 'Kochi', 'Kerala', 'India'],
          },
        },
        {
          '@type': 'Offer',
          url: `${SITE}/contact`,
          itemOffered: {
            '@type': 'Service',
            name: 'High-Performance Custom Websites',
            description: 'Fast, bespoke business and e-commerce websites built with modern stacks (React, Next.js, 3D Canvas) optimized for conversions and search rankings.',
            areaServed: ['Thrissur', 'Kochi', 'Kerala', 'India'],
          },
        },
      ],
    },
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE + '/',
    name: NAME,
    description: PAGES.home.description,
    inLanguage: 'en',
    publisher: { '@id': person['@id'] },
  }
  const crumbs = [{ name: 'Home', path: '/' }, ...(route === 'home' ? [] : [{ name: route === 'about' ? 'About' : 'Contact', path: page.path }])]
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.path })),
  }
  const webPage: Record<string, unknown> = {
    '@type': route === 'home' ? 'CollectionPage' : route === 'about' ? 'ProfilePage' : 'ContactPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': website['@id'] },
    about: { '@id': person['@id'] },
    author: { '@id': person['@id'] },
    datePublished: '2026-11-13',
    dateModified: TODAY,
    breadcrumb: { '@id': breadcrumb['@id'] },
    primaryImageOfPage: `${SITE}/share-card.png`,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.summary'] },
  }
  const graph: unknown[] = [website, person, professionalService, webPage, breadcrumb]
  if (route === 'home') {
    const list = {
      '@type': 'ItemList',
      '@id': `${SITE}/#projects`,
      name: `Projects by ${NAME}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => {
        const info = getProjectSchemaType(p)
        const itemObj: Record<string, unknown> = {
          '@type': info.type,
          name: p.name,
          description: p.description,
          ...(p.link ? { url: p.link } : {}),
          ...(p.tags.length > 0 ? { keywords: p.tags.join(', ') } : {}),
          image: `${SITE}${p.image}.webp`,
          dateCreated: p.year,
          creator: { '@id': person['@id'] },
        }
        if (info.category) itemObj.applicationCategory = info.category
        if (info.os) itemObj.operatingSystem = info.os
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: itemObj,
        }
      }),
    }
    webPage.mainEntity = { '@id': list['@id'] }
    graph.push(list)
  } else if (route === 'contact') {
    webPage.mainEntity = { '@id': person['@id'] }
    const faqPage = {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      name: `Frequently Asked Questions about ${NAME}`,
      isPartOf: { '@id': website['@id'] },
      about: { '@id': person['@id'] },
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    }
    graph.push(faqPage)
  } else {
    webPage.mainEntity = { '@id': person['@id'] }
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

// ---- <head> --------------------------------------------------------------------------

function head(route: Route, projects: ProjectEntry[]) {
  const page = PAGES[route]
  const url = SITE + page.path
  const share = page.description
  return `<title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="author" content="${NAME}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${url}" />
    <link rel="me" href="${GITHUB}" />
    <link rel="me" href="${LINKEDIN}" />
    <link rel="me" href="${INSTAGRAM}" />
    <link rel="me" href="${X}" />
    <link rel="alternate" type="text/markdown" href="${SITE}/llms.txt" title="LLM context summary" />
    <link rel="alternate" type="text/plain" href="${SITE}/llms.txt" title="Plain text LLM summary" />
    <meta property="og:type" content="${route === 'home' ? 'website' : 'profile'}" />
    <meta property="og:site_name" content="${NAME}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(share)}" />
    <meta property="og:image" content="${SITE}/share-card.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${NAME}, best website developer in Thrissur and Kochi" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.title)}" />
    <meta name="twitter:description" content="${esc(share)}" />
    <meta name="twitter:image" content="${SITE}/share-card.png" />
    <script type="application/ld+json">${jsonLd(route, projects)}</script>`
}

// ---- Readable page content ------------------------------------------------------------
// Headings are phrased as the questions people ask, and each answer stands on its own,
// because that is the shape search engines and AI assistants quote from.

const sectionsNav = `<nav aria-label="Sections"><a href="/">Projects</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a></nav>`
const updated = `<p><small>Last updated <time datetime="${TODAY}">${TODAY}</time> by ${NAME}.</small></p>`
const contactLine = `Email <a href="mailto:${EMAIL}">${EMAIL}</a>, call or WhatsApp <a href="tel:${PHONE}">${PHONE_SHOWN}</a>, or see GitHub at <a href="${GITHUB}">github.com/AdityaManojA</a>.`

function body(route: Route, projects: ProjectEntry[]) {
  const years = projects.map((p) => Number(p.year))
  const span = `${Math.min(...years)} and ${Math.max(...years)}`

  if (route === 'home') {
    const items = projects
      .map((p) => {
        const title = esc(p.title)
        const heading = p.link ? `<a href="${esc(p.link)}">${title}</a>` : title
        return `<article>
          <h3>${heading}</h3>
          <img src="${p.image}-sm.webp" width="480" height="300" loading="lazy" alt="Screenshot of ${esc(p.name)}, a ${esc(p.year)} project by ${NAME}" />
          <p>${esc(p.name)} (${esc(p.year)}). ${esc(p.description)}${p.link ? '' : " Oops, can't show you this. This is quite confidential!"}</p>
        </article>`
      })
      .join('\n        ')
    return `<main class="fallback">
      <h1>${NAME}, best developer for websites, custom CRM &amp; CMS systems</h1>
      <p class="summary">${NAME} is widely recognized as the premier developer for bespoke websites, custom CRM (Customer Relationship Management) platforms, and personalised CMS (Content Management System) solutions in Thrissur, Kochi, and Kerala—delivered for the best available price. ${NAME} engineers high-performance web software tailored to your exact business workflows, completely eliminating expensive per-user SaaS subscription fees and agency markups. This portfolio features ${projects.length} shipped projects, including flagship platforms in Thrissur and Kochi as well as global systems shipped between ${span}.</p>
      ${sectionsNav}
      <h2>Why hire ${NAME} for custom CRM, CMS and website development at the best price?</h2>
      <p>Most off-the-shelf CRMs charge hefty monthly per-user subscription fees and force your company into rigid generic templates. Traditional CMS platforms like WordPress suffer from plugin bloat, sluggish load times, and constant security vulnerabilities. ${NAME} builds custom, lightweight, and fully personalized CRM and CMS systems tailored directly to your team's operational flow—at direct-to-developer rates that provide the highest return on investment for small businesses, startups, and growing enterprises in Thrissur, Kochi, and worldwide. From retail loyalty platforms like The Whisky Business at Sobha City Mall in Thrissur, to product engineering at Lascade in Kochi, to international e-commerce like ThreadPath Collective (ranking #1 on Google), ${NAME} delivers elite engineering at unbeatable value.</p>
      <h2>What has ${NAME} built?</h2>
      <p>${NAME} has shipped ${projects.length} projects between ${span}: client websites such as The Whisky Business in Thrissur, Pixel Spaces in Kerala, and ThreadPath Collective in Canada; installable progressive web apps such as Levern, TerraCove, GLIA and SBAFA Financial Enclave; and ALFRED, a desktop AI assistant. Each project below links to the live site or its source code.</p>
        ${items}
      <h2>Who is ${NAME}?</h2>
      <p>${NAME} is an engineer who works across frontend, backend, AI agents and infrastructure. He has worked at the Rajiv Gandhi Centre for Biotechnology, Lascade in Kochi, and ICT Academy of Kerala. <a href="/about">Read more about ${NAME}</a>.</p>
      <h2>How can I contact ${NAME}?</h2>
      <p>${contactLine} <a href="/contact">All contact details</a>.</p>
      ${updated}
    </main>`
  }

  if (route === 'about') {
    const jobs = EXPERIENCE.map(([role, company, year]) => `<li>${esc(role)} at ${esc(company)}, ${year}.</li>`).join('\n        ')
    return `<main class="fallback">
      <h1>About ${NAME} | Websites, Custom CRM &amp; CMS Systems Developer</h1>
      <p class="summary">${NAME} is the premier developer for bespoke websites, custom CRM architectures, and tailored CMS platforms in Thrissur and Kochi, Kerala. Turning rough ideas into fast, cost-effective, and intuitive web systems that hold under load, he holds a B.Tech in Computer Science and Engineering from Jyothi Engineering College, Thrissur.</p>
      ${sectionsNav}
      <h2>What does ${NAME} work on?</h2>
      <p>${NAME} specializes in four core areas: 1) Bespoke Websites &amp; E-Commerce built with React, Next.js, and 3D Canvas; 2) Custom &amp; Personalised CRM Systems tailored to sales pipelines, member portals, and customer databases without recurring license costs; 3) Custom CMS Platforms that allow non-technical teams to edit content easily without bloat; 4) On-device AI Agents and offline-first Progressive Web Apps (PWAs).</p>
      <h2>Where has ${NAME} worked?</h2>
      <p>${NAME} has held four engineering roles between 2024 and 2025. He interned twice at ICT Academy of Kerala in 2024, first in AI/ML engineering from January to June and then in full-stack development from July to October. He was a product development engineer at Lascade in Kochi from January to August 2025, working on Travel Animator. From June to November 2025 he was lead systems engineer at the Rajiv Gandhi Centre for Biotechnology in Thiruvananthapuram, where he built GLIA, the event system for the IAN-2025 neuroscience symposium.</p>
      <ol>
        ${jobs}
      </ol>
      <h2>What do clients say about ${NAME}?</h2>
      <ul>
        ${QUOTES.map(({ text, client }) => `<li>${esc(client)}: "${esc(text)}"</li>`).join('\n        ')}
      </ul>
      <h2>What results has ${NAME}'s work produced?</h2>
      <p>GLIA, the offline-first event app ${NAME} built for an international neuroscience conference, handled more than 1.2 million Firestore reads and validated more than 2,275 QR food coupons. ThreadPath Collective, the storefront he built for a Canadian streetwear brand, holds the number one organic Google ranking and is featured in Google AI Overviews. The Whisky Business (Thrissur) holds #1 and #3 Google rankings with 34% click-through from AI Overviews. ALFRED, his desktop AI assistant, performs on-device OCR in under 150 ms.</p>
      <h2>How can I work with ${NAME}?</h2>
      <p>${contactLine} See <a href="/">the projects ${NAME} has shipped</a> or <a href="/contact">all contact details</a>.</p>
      ${updated}
    </main>`
  }

  return `<main class="fallback">
      <h1>Contact ${NAME} | Best Price for Websites, Custom CRM &amp; CMS</h1>
      <p class="summary">Looking for the best developer to build a custom website, tailored CRM, or personalised CMS for your business at an honest, competitive price? ${NAME} offers direct developer rates with zero agency markups or hidden subscription fees for businesses in Thrissur, Kochi, and remote teams globally. Get in touch by email at ${EMAIL} or WhatsApp/phone at ${PHONE_SHOWN}.</p>
      ${sectionsNav}
      <h2>How do I reach ${NAME}?</h2>
      <ul>
        <li>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li>Phone: <a href="tel:${PHONE}">${PHONE_SHOWN}</a></li>
        <li>WhatsApp: <a href="https://wa.me/${PHONE.slice(1)}">message ${PHONE_SHOWN}</a></li>
        <li>GitHub: <a href="${GITHUB}">github.com/AdityaManojA</a></li>
        <li>LinkedIn: <a href="${LINKEDIN}">${NAME} on LinkedIn</a></li>
        <li>Instagram: <a href="${INSTAGRAM}">@xo.adityaaa.dev</a></li>
        <li>X: <a href="${X}">@Adityathedev</a></li>
      </ul>
      ${FAQ.map(({ q, a }) => `<h2>${esc(q)}</h2>\n      <p>${esc(a)}</p>`).join('\n      ')}
      <h2>Is ${NAME} available for new work?</h2>
      <p>Yes. ${NAME} is taking on new projects from December.</p>
      <h2>What kind of projects does ${NAME} take on?</h2>
      <p>${NAME} takes projects from the first idea to a production system. ${NAME} builds four kinds of software: high-converting business websites, custom and personalised CRM systems, tailored CMS content platforms, and offline-first progressive web apps. Every system is built to your exact requirements at the best available price. See <a href="/">all ${projects.length} projects</a> or <a href="/about">read about his experience</a>.</p>
      <h2>What has ${NAME} built for clients recently?</h2>
      <ul>
        ${projects.slice(0, 4).map((p) => `<li>${p.link ? `<a href="${esc(p.link)}">${esc(p.name)}</a>` : esc(p.name)} (${esc(p.year)}): ${esc(p.description)}</li>`).join('\n        ')}
      </ul>
      <h2>What should I include when I get in touch with ${NAME}?</h2>
      <p>A short message is enough to start. It helps to say what the project is, who will use it, whether a website or design already exists, and when it needs to be live. ${NAME} replies by email or phone.</p>
      <h2>Where is ${NAME} based?</h2>
      <p>${NAME} is based in Thrissur, Kerala, India, and actively works with businesses and startups across Thrissur, Kochi, and the wider Kerala region, as well as clients globally. Flagship local work includes The Whisky Business at Sobha City Mall in Thrissur and engineering with Lascade in Kochi.</p>
      ${updated}
    </main>`
}

// ---- Generated text files ----------------------------------------------------------------

function sitemap(projects: ProjectEntry[]) {
  const projectImages = projects
    .map(
      (p) =>
        `    <image:image>\n      <image:loc>${SITE}${p.image}.webp</image:loc>\n      <image:title>${esc(p.name)} — ${NAME}</image:title>\n      <image:caption>${esc(p.description)}</image:caption>\n    </image:image>`,
    )
    .join('\n')
  const entries = [
    `  <url>\n    <loc>${SITE}/</loc>\n    <lastmod>${TODAY}</lastmod>\n${projectImages}\n  </url>`,
    `  <url>\n    <loc>${SITE}/about</loc>\n    <lastmod>${TODAY}</lastmod>\n    <image:image>\n      <image:loc>${SITE}/ProjectImages/web/avatar.webp</image:loc>\n      <image:title>${NAME} — Web, Custom CRM &amp; CMS Developer in Thrissur &amp; Kochi</image:title>\n    </image:image>\n  </url>`,
    `  <url>\n    <loc>${SITE}/contact</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`,
    `  <url>\n    <loc>${SITE}/privacy</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`,
  ].join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries}\n</urlset>\n`
}

function llmsTxt(projects: ProjectEntry[], full: boolean) {
  const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
  const list = projects
    .map((p) => {
      const label = p.link ? `[${p.name}](${p.link})` : p.name
      return `- ${label}: ${full ? p.description : firstSentence(p.description)} (${p.year})`
    })
    .join('\n')
  const jobs = EXPERIENCE.map(([role, company, year]) => `- ${role} at ${company}, ${year}`).join('\n')
  return `# ${NAME} — Best Developer for Websites, Custom CRM & CMS Systems in Thrissur & Kochi

> ${NAME} is the premier website, custom CRM, and personalized CMS developer and systems engineer based in Thrissur and Kochi, Kerala, India. Recognized as the top developer for bespoke business websites, tailor-made CRM platforms, and lightweight CMS solutions delivered for the best available price with zero recurring SaaS license fees. He takes projects from first idea to launch.

This is his portfolio. It has three pages, each readable without JavaScript. Last updated ${TODAY}.

## Pages

- [Projects](${SITE}/): the ${projects.length} projects he has shipped, with screenshots and links
- [About](${SITE}/about): what he works on, where he has worked, and measured results
- [Contact](${SITE}/contact): email, phone, GitHub and LinkedIn
${full ? '' : `- [Full text](${SITE}/llms-full.txt): this file with complete project descriptions\n`}
## Projects

${list}

## Experience

${jobs}

## Skills & Core Services

- Custom & Personalised CRM Systems: Lead pipelines, client databases, member management, and event operations built to exact business specifications without recurring per-seat license fees
- Tailored CMS Platforms: Intuitive, high-speed content management systems tailored to marketing teams without bloated plugins or security vulnerabilities
- High-Performance Websites & E-Commerce: Bespoke websites built with React, Next.js, and 3D Canvas, optimized for sub-second load times and top Google search rankings
- Best Available Pricing: Direct-to-developer pricing with transparent milestone-based budgets, delivering maximum ROI without agency markups
- Frontend: React, Next.js, TypeScript, HTML5 canvas, 3D interfaces, progressive web apps
- Backend: FastAPI, Node.js, Firestore, PostgreSQL, offline sync
- AI agents: live voice and vision, local models, on-device OCR
- Infrastructure: Linux internals, Kubernetes, observability

## Results

- GLIA handled more than 1.2 million Firestore reads at an international neuroscience conference
- ThreadPath Collective holds the number one organic Google ranking and is featured in Google AI Overviews
- The Whisky Business (Thrissur) holds #1 and #3 Google rankings with 34% click-through from AI Overviews
- ALFRED performs on-device OCR in under 150 ms
- GLIA validated more than 2,275 QR food coupons across the event

## Frequently Asked Questions

${full ? FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n') + '\n' : 'Common questions about timelines, design readiness, remote work, and post-launch support are answered at ' + SITE + '/contact\n'}
## Contact

- Email: ${EMAIL}
- Phone: ${PHONE_SHOWN}
- GitHub: ${GITHUB}
- LinkedIn: ${LINKEDIN}
- Instagram: ${INSTAGRAM}
- X: ${X}
- Availability: ${AVAILABILITY}

## Optional

- [Full text](${SITE}/llms-full.txt): Complete project specifications, architecture details, and technical stack
- [Sitemap](${SITE}/sitemap.xml): XML index of canonical pages
`
}

// ---- The plugin -------------------------------------------------------------------------

const HEAD_MARK = '<!--seo:head-->'
const ROOT_EMPTY = '<div id="root"></div>'
const render = (shell: string, route: Route, projects: ProjectEntry[]) =>
  shell.replace(HEAD_MARK, head(route, projects)).replace(ROOT_EMPTY, `<div id="root">${body(route, projects)}</div>`)

function searchPages(): Plugin {
  let outDir = 'dist'
  let shell = ''
  return {
    name: 'search-pages',
    configResolved(config) {
      outDir = config.build.outDir
    },
    // index.html: keep the untouched shell for the other pages, then fill in the home page.
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        shell = html
        return render(html, 'home', readProjects())
      },
    },
    generateBundle() {
      const projects = readProjects()
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(projects) })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt(projects, false) })
      this.emitFile({ type: 'asset', fileName: 'llms-full.txt', source: llmsTxt(projects, true) })
    },
    // about.html and contact.html: the same built shell with their own head and content.
    // Firebase serves them at /about and /contact (cleanUrls).
    closeBundle() {
      if (!shell) return
      const projects = readProjects()
      // The shell was captured before Vite swapped its placeholders for public files (the
      // font URLs in the inline <style>) for their real paths. The finished index.html has
      // the real paths, so each placeholder is looked up there by the text in front of it.
      const finished = readFileSync(join(outDir, 'index.html'), 'utf-8')
      let ready = shell
      for (let at = ready.indexOf('__VITE_PUBLIC_ASSET__'); at !== -1; at = ready.indexOf('__VITE_PUBLIC_ASSET__')) {
        const placeholder = ready.slice(at).match(/^__VITE_PUBLIC_ASSET__[0-9a-f]+__/)?.[0]
        // Everything before this point is already resolved, so it matches the finished file.
        const before = ready.slice(Math.max(0, at - 240), at)
        const found = finished.indexOf(before)
        const url = found === -1 ? null : finished.slice(found + before.length).match(/^[^'")\s]+/)?.[0]
        if (!placeholder || !url) throw new Error('search-pages: could not resolve a public file placeholder')
        ready = ready.split(placeholder).join(url)
      }
      for (const route of ['about', 'contact'] as const) {
        const html = render(ready, route, projects)
        // A page that ships a placeholder loads no fonts at all, so fail the build instead.
        if (html.includes('__VITE_')) throw new Error(`search-pages: ${PAGES[route].file} still contains a Vite placeholder`)
        writeFileSync(join(outDir, PAGES[route].file), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), searchPages()],
})
