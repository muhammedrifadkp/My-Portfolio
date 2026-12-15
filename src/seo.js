/**
 * Titles, descriptions, Open Graph, Twitter cards and linked JSON-LD structured
 * data for every route. The prerender script writes them into each page's static
 * HTML; the client keeps <head> synchronized on client-side navigation.
 */
import { bySlug, education, faqs, googleReviews, profile, projects, services, site } from './data/site'

const abs = (path) => site.url + (path === '/' ? '/' : path)
const cleanAsset = (p) => String(p).split('?')[0]
const absAsset = (p) => site.url + cleanAsset(p)

const PERSON = `${site.url}/#person`
const WEBSITE = `${site.url}/#website`
const SERVICE = `${site.url}/#service`
const OG_IMAGE = `${site.url}/og.jpg`
const LOGO_IMAGE = `${site.url}/android-chrome-512x512.png`
const DATE_PUBLISHED = '2025-01-15'
const DATE_MODIFIED = new Date().toISOString().slice(0, 10)

const imageObj = (url, width, height, caption) => ({
  '@type': 'ImageObject',
  url,
  width,
  height,
  ...(caption ? { caption } : {}),
})

const person = () => ({
  '@type': 'Person',
  '@id': PERSON,
  name: profile.name,
  givenName: 'Muhammed Rifad',
  familyName: 'KP',
  alternateName: ['Rifad', 'Muhammed Rifad', 'Rifad KP', 'muhammedrifadkp'],
  url: abs('/'),
  image: imageObj(`${site.url}/portrait.webp`, 630, 787, 'Muhammed Rifad KP, freelance full-stack web developer in Kozhikode, Kerala'),
  jobTitle: 'Freelance Web Developer, 3D Creator, AI Video & Brand Designer',
  description: 'Freelance web developer, 3D creator, AI video producer and brand poster designer in Kozhikode (Calicut), Kerala building fast websites, web apps, interactive Three.js 3D tours, Blender visuals, Malayalam AI ad films, Instagram Reels and ad posters for Kerala, India, UAE and Qatar clients.',
  email: `mailto:${profile.email}`,
  telephone: '+917356852496',
  worksFor: { '@id': SERVICE },
  nationality: { '@type': 'Country', name: 'India' },
  homeLocation: { '@type': 'Place', name: 'Theekkuni, Cherapuram, Kozhikode, Kerala 673507, India' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${profile.address.street}, ${profile.address.town}`,
    addressLocality: profile.locality,
    addressRegion: profile.region,
    postalCode: profile.address.postalCode,
    addressCountry: profile.country,
  },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Yenepoya University' },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Full-Stack Web Developer, 3D Creator, AI Video & Brand Designer',
    skills: 'Next.js 15, React, TypeScript, Node.js, Hono, Cloudflare Workers, D1, R2, Three.js, WebGL2, Blender 5, Cycles GPU, Google Flow (Veo), AI Ad Films, Remotion, FFmpeg, Video Editing, Malayalam Reels, Bilingual Brand & Ad Posters, Shopify, Technical SEO, Local SEO, GEO',
    occupationLocation: [
      { '@type': 'City', name: 'Kozhikode' },
      { '@type': 'AdministrativeArea', name: 'Kerala' },
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Qatar' },
    ],
  },
  knowsAbout: [
    'Full-Stack Web Development', 'Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'Hono',
    'MongoDB', 'Astro', 'Supabase', 'Cloudflare Workers', 'Cloudflare D1', 'Tailwind CSS', 'Three.js', 'WebGL2',
    'Interactive 3D Architectural Tours', 'Blender 3D Visualization', 'AI Ad Films',
    'Malayalam AI Video Production', 'Video Editing & Reels Production', 'Remotion Motion Graphics',
    'Brand & Ad Poster Design', 'Malayalam Typography & Campaign Design',
    'E-commerce Website Development', 'Bilingual Arabic & English Storefronts', 'Shopify Development',
    'Technical SEO', 'Local SEO', 'Google Business Profile Optimization',
    'Generative Engine Optimization (GEO)', 'Core Web Vitals Optimization',
  ],
  knowsLanguage: ['en', 'ml'],
  sameAs: [...profile.socials.map((s) => s.href), googleReviews.mapsUrl].filter(Boolean),
})

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: abs('/'),
  name: `${profile.name} — ${site.name}`,
  alternateName: [site.name, profile.name, 'Rifad KP', 'Muhammed Rifad - Web Developer & Designer', 'Muhammed Rifad Portfolio'],
  description: 'Portfolio of Muhammed Rifad KP, freelance full-stack web developer, 3D creator, AI video producer and poster designer in Kozhikode (Calicut), Kerala serving businesses in India, UAE and Qatar.',
  inLanguage: 'en',
  publisher: { '@id': PERSON },
  creator: { '@id': PERSON },
  copyrightHolder: { '@id': PERSON },
})

const service = () => ({
  '@type': 'ProfessionalService',
  '@id': SERVICE,
  name: 'Muhammed Rifad - Web Developer & Designer',
  alternateName: [profile.name, `${profile.name} — Freelance Web Development`, 'Rifad Web Development Kozhikode'],
  description: 'Freelance web developer, 3D creator, AI video producer and brand designer in Kozhikode (Calicut), Kerala building fast websites, online stores, solar & business CRMs, interactive 3D tours, Malayalam AI ad films, reels and ad posters for Kerala, India, UAE and Qatar clients.',
  serviceType: [
    'Freelance Web Development',
    'Web Design',
    'E-commerce Website Development',
    'Full-Stack Web Applications & CRMs',
    'Interactive 3D Architectural Tours & Blender Visualization',
    'AI Ad Films & Commercial Video Production',
    'Video Editing, Motion Graphics & Instagram Reels',
    'Brand & Social Media Ad Poster Design',
    'Local SEO, GEO & Performance Optimization',
  ],
  url: abs('/'),
  hasMap: googleReviews.mapsUrl,
  logo: imageObj(LOGO_IMAGE, 512, 512, 'Rifad monogram logo'),
  image: imageObj(OG_IMAGE, 1200, 630, 'Muhammed Rifad KP — Freelance Web Developer in Kozhikode'),
  priceRange: '$$',
  telephone: '+917356852496',
  email: profile.email,
  founder: { '@id': PERSON },
  sameAs: [...profile.socials.map((s) => s.href), googleReviews.mapsUrl].filter(Boolean),
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${profile.address.street}, ${profile.address.town}`,
    addressLocality: profile.locality,
    addressRegion: profile.region,
    postalCode: profile.address.postalCode,
    addressCountry: profile.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: '+917356852496',
      email: profile.email,
      url: profile.whatsapp,
      areaServed: ['IN', 'AE', 'QA'],
      availableLanguage: ['English', 'Malayalam'],
    },
  ],
  areaServed: [
    { '@type': 'Place', name: 'Theekkuni, Cherapuram' },
    { '@type': 'City', name: 'Kozhikode', alternateName: 'Calicut' },
    { '@type': 'City', name: 'Vadakara' },
    { '@type': 'City', name: 'Kuttiady' },
    { '@type': 'City', name: 'Nadapuram' },
    { '@type': 'City', name: 'Malappuram' },
    { '@type': 'City', name: 'Kannur' },
    { '@type': 'City', name: 'Thrissur' },
    { '@type': 'City', name: 'Kasaragod' },
    { '@type': 'City', name: 'Kochi' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'AdministrativeArea', name: 'Kerala' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'City', name: 'Abu Dhabi' },
    { '@type': 'City', name: 'Sharjah' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'City', name: 'Doha' },
    { '@type': 'Country', name: 'Qatar' },
  ],
  knowsLanguage: ['en', 'ml'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web, 3D, AI video & brand poster services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.text },
    })),
  },
})

const crumbs = (path, items) => ({
  '@type': 'BreadcrumbList',
  '@id': `${abs(path)}#breadcrumb`,
  itemListElement: items.map(([name, p], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(p),
  })),
})

const page = (type, path, name, description, extra = {}) => ({
  '@type': type,
  '@id': `${abs(path)}#page`,
  url: abs(path),
  name,
  description,
  inLanguage: 'en',
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,
  isPartOf: { '@id': WEBSITE },
  ...extra,
})

const faqNode = (path) => ({
  '@type': 'FAQPage',
  '@id': `${abs(path)}#faq`,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const work = (p) => ({
  '@type': 'CreativeWork',
  '@id': `${abs(`/projects/${p.slug}`)}#work`,
  name: p.name,
  headline: `${p.name}: ${p.caseStudy?.title ?? p.kind}`,
  description: p.pitch,
  url: abs(`/projects/${p.slug}`),
  mainEntityOfPage: { '@id': `${abs(`/projects/${p.slug}`)}#page` },
  ...(p.url ? { sameAs: p.url } : {}),
  image: imageObj(absAsset(p.src), 1600, 1000, `${p.name} — ${p.kind} built by Muhammed Rifad KP`),
  author: { '@id': PERSON },
  creator: { '@id': PERSON },
  publisher: { '@id': PERSON },
  inLanguage: 'en',
  keywords: p.stack.join(', '),
  genre: p.kind,
})

const videoNode = (p) => ({
  '@type': 'VideoObject',
  '@id': `${abs(`/projects/${p.slug}`)}#video`,
  name: p.name,
  description: p.pitch,
  thumbnailUrl: absAsset(p.src),
  contentUrl: absAsset(p.video),
  embedUrl: abs(`/projects/${p.slug}`),
  uploadDate: site.updated,
  creator: { '@id': PERSON },
  publisher: { '@id': PERSON },
})

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

/** Everything a page needs in <head>. */
export function metaFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const base = {
    path,
    canonical: abs(path),
    image: OG_IMAGE,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: 'image/jpeg',
    imageAlt: 'Muhammed Rifad KP — Freelance Full-Stack Web Developer in Kozhikode, Kerala',
    type: 'website',
    index: true,
  }

  if (path === '/') {
    const title = 'Muhammed Rifad KP — Web, 3D & AI Video Creator in Kozhikode'
    const description = 'Freelance web developer, 3D creator & AI video producer in Kozhikode (Calicut), Kerala. Websites, web apps, 3D tours, AI ad films & reels for India & UAE.'
    const featuredList = {
      '@type': 'ItemList',
      '@id': `${abs('/')}#selected-work`,
      name: 'Selected web development projects by Muhammed Rifad KP',
      numberOfItems: projects.length,
      itemListElement: projects.slice(0, 10).map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: abs(`/projects/${p.slug}`),
      })),
    }
    return {
      ...base,
      title,
      description,
      jsonLd: graph(
        website(),
        person(),
        service(),
        page('WebPage', '/', title, description, {
          about: { '@id': PERSON },
          mainEntity: { '@id': SERVICE },
          primaryImageOfPage: imageObj(OG_IMAGE, 1200, 630, base.imageAlt),
        }),
        featuredList,
        faqNode('/')
      ),
    }
  }
  if (path === '/freelance-web-developer-kozhikode') {
    const title = 'Freelance Web, 3D & Video Creator in Kozhikode | Rifad KP'
    const description = 'Hire Muhammed Rifad KP in Kozhikode (Calicut) for fast websites, online stores, web apps, interactive 3D architectural tours, AI ad films and video reels.'
    return {
      ...base,
      title,
      description,
      jsonLd: graph(
        website(),
        person(),
        service(),
        page('WebPage', path, title, description, {
          about: { '@id': SERVICE },
          mainEntity: { '@id': SERVICE },
          primaryImageOfPage: imageObj(OG_IMAGE, 1200, 630, title),
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
        }),
        faqNode(path),
        crumbs(path, [['Home', '/'], ['Freelance Web Developer Kozhikode', path]])
      ),
    }
  }
  if (path === '/projects') {
    const title = `Work: ${projects.length} Web, 3D & Video Projects | Muhammed Rifad KP`
    const description = `Explore ${projects.length} live websites, web apps, interactive 3D tours, AI ad films and reels built by Muhammed Rifad KP for brands in Kerala, India and UAE.`
    return {
      ...base,
      title,
      description,
      jsonLd: graph(
        website(),
        person(),
        page('CollectionPage', path, title, description, {
          primaryImageOfPage: imageObj(OG_IMAGE, 1200, 630, title),
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: projects.length,
            itemListElement: projects.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: p.name,
              url: abs(`/projects/${p.slug}`),
            })),
          },
        }),
        crumbs(path, [['Home', '/'], ['Work', path]])
      ),
    }
  }
  if (path.startsWith('/projects/')) {
    const p = bySlug[path.slice('/projects/'.length)]
    if (p) {
      const fullTitle = `${p.name}: ${p.caseStudy?.title ?? p.kind} | Rifad KP`
      const shortTitle = `${p.name} — ${p.kind} | Rifad KP`
      const title = fullTitle.length <= 68 ? fullTitle : shortTitle.length <= 68 ? shortTitle : `${p.name} | Muhammed Rifad KP`

      const stackLine = `Built with ${p.stack.slice(0, 3).join(', ')}.`
      const byline = `Built by Muhammed Rifad KP.`
      const candidate = p.caseStudy ? `${p.pitch} ${byline}` : `${p.pitch} ${stackLine}`
      const description =
        candidate.length <= 160
          ? candidate
          : p.pitch.length <= 160
            ? p.pitch
            : `${p.pitch.slice(0, 155).replace(/\s+\S*$/, '')}…`

      const projImg = absAsset(p.src)
      const projAlt = p.category === '3d' || p.category === 'video' || p.category === 'design'
        ? `${p.name} — ${p.kind} created by Muhammed Rifad KP`
        : `${p.name} — ${p.kind} website built by Muhammed Rifad KP`
      return {
        ...base,
        title,
        description,
        image: projImg,
        imageWidth: 1600,
        imageHeight: 1000,
        imageType: 'image/webp',
        imageAlt: projAlt,
        type: 'article',
        jsonLd: graph(
          website(),
          person(),
          page('WebPage', path, title, description, {
            mainEntity: { '@id': `${abs(path)}#work` },
            primaryImageOfPage: imageObj(projImg, 1600, 1000, projAlt),
            breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
          }),
          work(p),
          ...(p.video ? [videoNode(p)] : []),
          crumbs(path, [['Home', '/'], ['Work', '/projects'], [p.name, path]])
        ),
      }
    }
  }
  if (path === '/about') {
    const title = 'About Muhammed Rifad KP | Web, 3D & AI Video Creator'
    const description = 'Muhammed Rifad KP is a full-stack web developer, 3D creator and AI video producer from Kozhikode (Calicut), Kerala serving brands in India, UAE and Qatar.'
    const portraitAlt = 'Portrait of Muhammed Rifad KP, freelance full-stack web developer in Kozhikode'
    return {
      ...base,
      title,
      description,
      image: `${site.url}/portrait.webp`,
      imageWidth: 630,
      imageHeight: 787,
      imageType: 'image/webp',
      imageAlt: portraitAlt,
      type: 'profile',
      jsonLd: graph(
        website(),
        {
          ...person(),
          hasCredential: education.map((e) => ({
            '@type': 'EducationalOccupationalCredential',
            name: e.what,
            recognizedBy: { '@type': 'Organization', name: e.where },
          })),
        },
        page('ProfilePage', path, title, description, {
          mainEntity: { '@id': PERSON },
          primaryImageOfPage: imageObj(`${site.url}/portrait.webp`, 630, 787, portraitAlt),
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
        }),
        crumbs(path, [['Home', '/'], ['About', path]])
      ),
    }
  }
  if (path === '/contact') {
    const title = 'Contact Muhammed Rifad KP | Start a Web, 3D or Video Project'
    const description = `Message Muhammed Rifad KP on WhatsApp (${profile.phone}) or email ${profile.email} to plan a website, web app, interactive 3D tour, AI ad film or reel.`
    return {
      ...base,
      title,
      description,
      jsonLd: graph(
        website(),
        person(),
        service(),
        page('ContactPage', path, title, description, {
          mainEntity: { '@id': PERSON },
          primaryImageOfPage: imageObj(OG_IMAGE, 1200, 630, title),
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
        }),
        faqNode(path),
        crumbs(path, [['Home', '/'], ['Contact', path]])
      ),
    }
  }
  if (path === '/ai') {
    const title = 'Ask AI About Rifad’s Work | Muhammed Rifad KP'
    const description = 'Ask an AI assistant about Muhammed Rifad KP: live client projects, web development stack, timelines and how to start a project in Kerala or the UAE.'
    return {
      ...base,
      title,
      description,
      jsonLd: graph(
        website(),
        person(),
        page('WebPage', path, title, description, {
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
        }),
        crumbs(path, [['Home', '/'], ['Ask AI', path]])
      ),
    }
  }
  return {
    ...base,
    canonical: null,
    index: false,
    title: 'Page not found | Muhammed Rifad KP',
    description: 'This page does not exist. Explore the portfolio and projects of Muhammed Rifad KP instead.',
    jsonLd: graph(website(), person()),
  }
}

/** Every URL that gets its own HTML file and a sitemap entry. */
export const staticPaths = [
  '/',
  '/freelance-web-developer-kozhikode',
  '/projects',
  ...projects.map((p) => `/projects/${p.slug}`),
  '/about',
  '/contact',
  '/ai',
]

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The <head> tags for a route, as an HTML string (used when prerendering). */
export function headTags(m) {
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.index ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow'}" />`,
    m.canonical ? `<link rel="canonical" href="${m.canonical}" />` : '',
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.canonical ? `<meta property="og:url" content="${m.canonical}" />` : '',
    `<meta property="og:image" content="${m.image}" />`,
    `<meta property="og:image:width" content="${m.imageWidth}" />`,
    `<meta property="og:image:height" content="${m.imageHeight}" />`,
    `<meta property="og:image:type" content="${m.imageType}" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:locale:alternate" content="ml_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${m.image}" />`,
    `<meta name="twitter:image:alt" content="${esc(m.imageAlt)}" />`,
    `<script type="application/ld+json" id="ld">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n  ')
}

/** Client side: bring <head> in line with the route just navigated to. */
export function applyMeta(pathname) {
  const m = metaFor(pathname)
  document.title = m.title
  const set = (sel, attr, value) => {
    const el = document.head.querySelector(sel)
    if (el && value != null) el.setAttribute(attr, String(value))
  }
  set('meta[name="description"]', 'content', m.description)
  set('meta[name="robots"]', 'content', m.index ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow')
  const canon = document.head.querySelector('link[rel="canonical"]')
  if (m.canonical) {
    if (canon) canon.setAttribute('href', m.canonical)
    else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = m.canonical
      document.head.appendChild(link)
    }
  } else if (canon) {
    canon.remove()
  }
  set('meta[property="og:type"]', 'content', m.type)
  set('meta[property="og:title"]', 'content', m.title)
  set('meta[property="og:description"]', 'content', m.description)
  if (m.canonical) set('meta[property="og:url"]', 'content', m.canonical)
  set('meta[property="og:image"]', 'content', m.image)
  set('meta[property="og:image:width"]', 'content', m.imageWidth)
  set('meta[property="og:image:height"]', 'content', m.imageHeight)
  set('meta[property="og:image:type"]', 'content', m.imageType)
  set('meta[property="og:image:alt"]', 'content', m.imageAlt)
  set('meta[name="twitter:title"]', 'content', m.title)
  set('meta[name="twitter:description"]', 'content', m.description)
  set('meta[name="twitter:image"]', 'content', m.image)
  set('meta[name="twitter:image:alt"]', 'content', m.imageAlt)
  const ld = document.getElementById('ld')
  if (ld) ld.textContent = JSON.stringify(m.jsonLd)
}
