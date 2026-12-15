/**
 * Runs after `vite build`. Turns the single-page app into real HTML files:
 * one per route, each with its own title, description, canonical URL and
 * structured data, so search engines and AI crawlers read the content
 * without running any JavaScript. Also writes sitemap.xml and llms.txt.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const { render, staticPaths, data } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo-->') || !template.includes('<!--app-html-->')) {
  throw new Error('Prerendering requires a fresh Vite build. Run npm run build.')
}
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'))
const { site, profile, projects, clientLogos, googleReviews, services, faqs, process: steps, experience, education, skills } = data

/* the JS a page needs, so the browser can fetch it alongside the entry */
const pageFile = { home: 'Home', kozhikode: 'Kozhikode', projects: 'Projects', project: 'Project', about: 'About', contact: 'Contact', ai: 'AI', notfound: 'NotFound' }
function preloads(route) {
  const seen = new Set()
  const walk = (key) => {
    const chunk = manifest[key]
    if (!chunk || seen.has(chunk.file)) return
    seen.add(chunk.file)
    ;(chunk.imports || []).forEach(walk)
  }
  walk(`src/pages/${pageFile[route]}.jsx`)
  const entry = manifest['index.html']
  return [...seen].filter((f) => !entry || f !== entry.file).map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`)
}

function build(url, extraHead = []) {
  const { html, head, route } = render(url)
  const pre = [...extraHead, ...preloads(route)].join('\n  ')
  return template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head)
    .replace('<!--preload-->', () => pre)
    .replace('<!--app-html-->', () => html)
}

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
}

const heroPoster = [
  '<link rel="preload" as="image" href="/poster-desk.webp" media="(min-aspect-ratio: 7/10)" fetchpriority="high" />',
  '<link rel="preload" as="image" href="/poster-desk-tall.webp" media="(max-aspect-ratio: 7/10)" fetchpriority="high" />',
]

for (const url of staticPaths) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
  write(file, build(url, url === '/' ? heroPoster : []))
}
write(path.join(dist, '404.html'), build('/404'))

/* ---- sitemap.xml ---- */
const loc = (u) => site.url + (u === '/' ? '/' : u)
const cleanUrl = (u) => String(u).split('?')[0]
const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const today = new Date().toISOString().slice(0, 10)

const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticPaths
  .map((u) => {
    const p = u.startsWith('/projects/') ? projects.find((x) => u === `/projects/${x.slug}`) : null
    let image = ''
    if (p) {
      image = `\n    <image:image>\n      <image:loc>${site.url}${cleanUrl(p.src)}</image:loc>\n      <image:title>${xmlEsc(p.name)}</image:title>\n      <image:caption>${xmlEsc(`${p.name} — ${p.kind}`)}</image:caption>\n    </image:image>`
    } else if (u === '/') {
      image = `\n    <image:image>\n      <image:loc>${site.url}/og.jpg</image:loc>\n      <image:title>Muhammed Rifad KP — Freelance Web Developer in Kozhikode</image:title>\n    </image:image>`
    } else if (u === '/about') {
      image = `\n    <image:image>\n      <image:loc>${site.url}/portrait.webp</image:loc>\n      <image:title>Muhammed Rifad KP Portrait</image:title>\n    </image:image>`
    }
    return `  <url>\n    <loc>${loc(u)}</loc>\n    <lastmod>${today}</lastmod>${image}\n  </url>`
  })
  .join('\n')}
</urlset>
`
write(path.join(dist, 'sitemap.xml'), sitemapContent)
write(path.join(root, 'public/sitemap.xml'), sitemapContent)

/* ---- llms.txt: the site in plain Markdown for AI assistants ---- */
const projectLine = (p) => `- [${p.name}](${site.url}/projects/${p.slug}): ${p.kind}. ${p.pitch} Built with ${p.stack.join(', ')}.${p.url ? ` Live at ${p.url}` : ''}`
const caseDetails = (p) => p.caseStudy ? `\n- Context: ${p.caseStudy.context}\n- What Rifad built: ${p.caseStudy.approach}` : ''
const llms = `# ${profile.name} (${site.name})

> ${profile.name} is a freelance full-stack web developer, interactive 3D creator, AI video producer and brand poster designer based in ${profile.city}, India (verified Google Business Profile: "Muhammed Rifad - Web Developer & Designer"). He builds fast websites, bilingual online stores, custom CRM web apps, Three.js & WebGL2 interactive 3D architectural tours, Blender 5 Cycles visuals, Malayalam & English AI ad films, Instagram Reels and bilingual print/social ad posters for businesses in Kerala, India, the UAE and Qatar. Portfolio: ${site.url}

## Key facts

- Name: ${profile.name} (also known as Rifad, Rifad KP)
- Business Profile Name: Muhammed Rifad - Web Developer & Designer
- Role: ${profile.role} & IT teacher
- Location: ${profile.address.formatted}, India (Plus Code ${profile.address.plusCode}; coordinates ${site.geo.lat}, ${site.geo.lng}). Works locally in Theekkuni, Cherapuram, Kuttiady, Vadakara, Nadapuram, Kozhikode, Malappuram, Kannur, Thrissur, Kasaragod, Kochi and Chennai, and remotely with clients in the UAE (Dubai, Abu Dhabi, Sharjah) and Qatar (Doha)
- Direct Google Maps Location: ${profile.mapsUrl}
- Education: Bachelor of Computer Applications, Yenepoya University, Mangaluru (2021 to 2024)
- Contact: WhatsApp or phone ${profile.phone}, email ${profile.email}
- Google Business Profile (Maps): ${googleReviews.mapsUrl}
- Google Review Link: ${googleReviews.profileUrl}
- Profiles: ${profile.socials.map((s) => `${s.label} ${s.href}`).join(', ')}
- Projects shown: ${projects.length}
- Client brands featured: ${clientLogos.map((c) => c.name).join(', ')}
- Last updated: ${today}

## Services

${services.map((s) => `- ${s.name}: ${s.text}`).join('\n')}

## How a project goes

${steps.map((s, i) => `${i + 1}. ${s.title} ${s.text}`).join('\n')}

## Pages

- [Home](${site.url}/): overview, selected work, services and contact
- [Freelance Web Developer in Kozhikode](${site.url}/freelance-web-developer-kozhikode): local web development services, timelines, stack and client proof in Kozhikode (Calicut), Kerala
- [Work](${site.url}/projects): all ${projects.length} projects
- [About](${site.url}/about): experience, skills and education
- [Contact](${site.url}/contact): WhatsApp, email, phone and common questions
- [Ask AI](${site.url}/ai): an assistant that answers questions about his work

## Projects

${projects.map(projectLine).join('\n')}

## Questions and answers

${faqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`
write(path.join(dist, 'llms.txt'), llms)
write(path.join(root, 'public/llms.txt'), llms)

const full = `${llms}
## Experience

${experience.map((x) => `- ${x.role}, ${x.where} (${x.when}): ${x.text}`).join('\n')}

## Education

${education.map((e) => `- ${e.what}, ${e.where} (${e.when})`).join('\n')}

## Skills

${skills.map((g) => `- ${g.group}: ${g.items.join(', ')}`).join('\n')}

## Project details

${projects.map((p) => `### ${p.name}\n- Type: ${p.kind}\n- What it is: ${p.pitch}${caseDetails(p)}\n- Highlights: ${p.points.join('; ')}\n- Built with: ${p.stack.join(', ')}${p.url ? `\n- Live site: ${p.url}` : ''}\n- Case page: ${site.url}/projects/${p.slug}`).join('\n\n')}
`
write(path.join(dist, 'llms-full.txt'), full)
write(path.join(root, 'public/llms-full.txt'), full)

console.log(`prerendered ${staticPaths.length} pages + 404, sitemap.xml, llms.txt, llms-full.txt`)
