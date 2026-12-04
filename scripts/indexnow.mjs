/**
 * Notifies participating search engines (Bing, Yandex, Naver, Seznam, and AI
 * search crawlers using IndexNow) about changed URLs after deployment.
 *
 * Usage:
 *   npm run indexnow -- /projects/rasdent /
 *   npm run indexnow:all
 */
import fs from 'node:fs'
import path from 'node:path'
import { site } from '../src/data/site.js'

const KEY = 'cfc7da3d26fbb6cc36170f5c5964452f'
const { host, origin } = new URL(site.url)
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://yandex.com/indexnow']

function readSitemapUrls() {
  const xmlPath = path.join(process.cwd(), 'public', 'sitemap.xml')
  const xml = fs.readFileSync(xmlPath, 'utf8')
  return [...xml.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

try {
  const args = process.argv.slice(2)
  if (!args.length) {
    throw new Error('Usage: npm run indexnow -- /changed-path [/another-path] OR npm run indexnow -- --all')
  }

  let urls
  if (args.includes('--all')) {
    urls = readSitemapUrls()
  } else {
    urls = args.map((p) => {
      const url = new URL(p, origin)
      if (!p.startsWith('/') || url.href !== origin + url.pathname) {
        throw new Error(`Expected a same-site path without a query or fragment: ${p}`)
      }
      return url.href
    })
  }

  const urlList = [...new Set(urls)]
  if (!urlList.length) throw new Error('No URLs found to submit.')

  const payload = JSON.stringify({
    host,
    key: KEY,
    keyLocation: `${origin}/${KEY}.txt`,
    urlList,
  })

  let lastError = null
  for (const endpoint of ENDPOINTS) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: payload,
        signal: AbortSignal.timeout(15_000),
      })
      if (response.status === 200 || response.status === 202) {
        const detail = response.status === 202 ? 'key verification pending' : 'URLs received'
        console.log(`IndexNow (${new URL(endpoint).host}): ${urlList.length} URLs submitted (${detail}).`)
        lastError = null
        break
      }
      lastError = new Error(`${endpoint} -> HTTP ${response.status}: ${await response.text()}`)
    } catch (err) {
      lastError = err
    }
  }

  if (lastError) throw lastError
} catch (error) {
  console.error(`IndexNow: ${error.message}`)
  process.exitCode = 1
}
