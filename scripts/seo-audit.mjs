/**
 * Technical SEO & asset verifier for the prerendered ./dist build.
 * Run after `npm run build`: `npm run seo:audit`
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')

const errors = []
const warnings = []

const fail = (msg) => errors.push(msg)
const warn = (msg) => warnings.push(msg)

function read(rel) {
  const full = path.join(dist, rel)
  if (!fs.existsSync(full)) {
    fail(`Missing required build file: dist/${rel}`)
    return null
  }
  return fs.readFileSync(full, 'utf8')
}

const sitemap = read('sitemap.xml')
const robots = read('robots.txt')
const llms = read('llms.txt')
const llmsFull = read('llms-full.txt')
const notFoundHtml = read('404.html')

if (robots && !robots.includes('Sitemap: https://www.rifad.site/sitemap.xml')) {
  fail('robots.txt is missing the canonical Sitemap directive.')
}
if (llms && llms.length < 500) warn('llms.txt looks unexpectedly short.')
if (llmsFull && llmsFull.length < 1500) warn('llms-full.txt looks unexpectedly short.')

if (notFoundHtml) {
  if (!notFoundHtml.includes('noindex')) fail('404.html must include noindex in robots meta.')
  if (/<link rel="canonical"/.test(notFoundHtml)) fail('404.html should not declare a canonical tag.')
}

const urls = sitemap ? [...sitemap.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]) : []
if (!urls.length) fail('sitemap.xml contains zero <loc> entries.')
if (sitemap && !sitemap.includes('<lastmod>')) fail('sitemap.xml is missing <lastmod> entries.')

const seenTitles = new Map()
const seenDescs = new Map()
let checkedPages = 0

for (const loc of urls) {
  const { pathname } = new URL(loc)
  const rel = pathname === '/' ? 'index.html' : path.join(pathname.replace(/^\//, ''), 'index.html')
  const html = read(rel)
  if (!html) continue
  checkedPages++

  const titleMatch = html.match(/<title>([^<]+)<\/title>/)
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/)
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/)
  const ogImgMatch = html.match(/<meta property="og:image" content="([^"]+)"/)
  const ogWMatch = html.match(/<meta property="og:image:width" content="(\d+)"/)
  const ogHMatch = html.match(/<meta property="og:image:height" content="(\d+)"/)
  const ldMatch = html.match(/<script type="application\/ld\+json" id="ld">([\s\S]*?)<\/script>/)
  const h1s = [...html.matchAll(/<h1\b[^>]*>/gi)]

  if (!titleMatch) fail(`${pathname}: missing <title>`)
  else {
    const t = titleMatch[1]
    if (t.length > 70) warn(`${pathname}: <title> is ${t.length} chars (>70): "${t}"`)
    if (seenTitles.has(t)) fail(`${pathname}: duplicate <title> with ${seenTitles.get(t)}`)
    seenTitles.set(t, pathname)
  }

  if (!descMatch) fail(`${pathname}: missing meta description`)
  else {
    const d = descMatch[1]
    if (d.length < 70 || d.length > 175) warn(`${pathname}: meta description is ${d.length} chars`)
    if (seenDescs.has(d)) fail(`${pathname}: duplicate meta description with ${seenDescs.get(d)}`)
    seenDescs.set(d, pathname)
  }

  if (!canonMatch) fail(`${pathname}: missing canonical link`)
  else if (canonMatch[1] !== loc) fail(`${pathname}: canonical (${canonMatch[1]}) !== sitemap loc (${loc})`)

  if (!ogImgMatch) fail(`${pathname}: missing og:image`)
  else if (ogImgMatch[1].includes('?')) warn(`${pathname}: og:image contains query string (${ogImgMatch[1]})`)
  if (!ogWMatch || !ogHMatch) warn(`${pathname}: missing og:image:width or og:image:height`)

  if (h1s.length !== 1) fail(`${pathname}: expected 1 <h1>, found ${h1s.length}`)

  if (!ldMatch) fail(`${pathname}: missing JSON-LD structured data`)
  else {
    try {
      const parsed = JSON.parse(ldMatch[1])
      if (parsed['@context'] !== 'https://schema.org' || !Array.isArray(parsed['@graph'])) {
        fail(`${pathname}: invalid JSON-LD @context or @graph`)
      }
    } catch (e) {
      fail(`${pathname}: malformed JSON-LD (${e.message})`)
    }
  }

  // Verify local /logos/ and /work/ images exist in dist
  const localImgs = [...html.matchAll(/src="(\/(?:logos|work)\/[^"?]+)/g)].map((m) => m[1])
  for (const imgPath of new Set(localImgs)) {
    const fullImg = path.join(dist, imgPath.replace(/^\//, ''))
    if (!fs.existsSync(fullImg)) fail(`${pathname}: broken local image ${imgPath}`)
  }
}

console.log(`SEO Audit: checked ${checkedPages} prerendered pages, ${errors.length} errors, ${warnings.length} warnings.`)
for (const w of warnings) console.warn(`  WARN: ${w}`)
for (const e of errors) console.error(`  FAIL: ${e}`)

if (errors.length) process.exit(1)
