import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Film, LayoutGrid, List, Lock, Play, Search, X } from 'lucide-react'
import TLink from '../components/TLink'
import { bySlug, categories, hostOf, projects } from '../data/site'
import ContactBand from '../sections/ContactBand'
import { triggerHaptic } from '../utils/haptics'
import './Projects.css'

const featuredSlugs = ['3n-lab-design', 'downtown-3d', 'pontis-flow', 'nre-ai-film', 'plotfound-reels', 'plotfound-posters']
const featured = featuredSlugs.map((s) => bySlug[s]).filter(Boolean)

function FeaturedCard({ p, index, wide = false }) {
  const host = p.url ? hostOf(p.url) : p.urlLabel || p.name
  return (
    <article
      className={`wfeat-card ${wide ? 'is-wide' : ''}`}
      style={{ '--tint': p.tint }}
      aria-labelledby={`feat-${p.slug}`}
      data-reveal
    >
      <div className="wfeat-stage">
        <TLink to={`/projects/${p.slug}`} className="wfeat-browser" aria-label={`${p.name}: view case study`}>
          <div className="wfeat-bar" aria-hidden="true">
            <span className="wfeat-dots"><i /><i /><i /></span>
            <span className="wfeat-url">
              {p.video ? <Film aria-hidden="true" /> : <Lock aria-hidden="true" />}
              <span>{host}</span>
            </span>
          </div>
          <div className="wfeat-shot">
            <img
              src={wide ? p.src : p.small}
              srcSet={`${p.small} 800w, ${p.src} 1600w`}
              sizes={wide ? '(max-width: 900px) 92vw, 680px' : '(max-width: 900px) 92vw, 540px'}
              alt={`${p.name} ${p.video ? 'video frame' : p.category === '3d' ? '3D scene' : 'desktop interface'}`}
              width="1600"
              height="1000"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
            {p.video && (
              <span className="wfeat-play-pill" aria-hidden="true">
                <Play aria-hidden="true" /> Play preview
              </span>
            )}
          </div>
        </TLink>

        {p.phone && (
          <TLink to={`/projects/${p.slug}`} className="wfeat-phone" aria-label={`${p.name} mobile preview`}>
            <img
              src={p.phone}
              alt={`${p.name} mobile view`}
              width="540"
              height="1169"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </TLink>
        )}
      </div>

      <div className="wfeat-body">
        <div className="wfeat-meta">
          <span className="wfeat-num tabular">0{index + 1}</span>
          <span className="wfeat-kind t-small muted">{p.kind}</span>
        </div>

        <h3 id={`feat-${p.slug}`} className="wfeat-name">
          <TLink to={`/projects/${p.slug}`}>{p.name}</TLink>
        </h3>

        <p className="wfeat-pitch">{p.pitch}</p>

        {wide && p.points?.length > 0 && (
          <ul className="wfeat-points">
            {p.points.slice(0, 3).map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        )}

        <ul className="wfeat-stack" aria-label="Built with">
          {p.stack.slice(0, wide ? 4 : 3).map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>

        <div className="wfeat-actions">
          {p.url && (
            <a
              className="btn btn-primary btn-small"
              href={p.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => triggerHaptic('light')}
            >
              {p.ctaLabel || 'Visit site'} <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          <TLink
            className={p.url ? 'btn btn-small' : 'btn btn-primary btn-small'}
            to={`/projects/${p.slug}`}
            onClick={() => triggerHaptic('light')}
          >
            {p.video && !p.url ? (
              <><Play aria-hidden="true" /> Watch preview</>
            ) : (
              <>Case study <ArrowRight aria-hidden="true" /></>
            )}
          </TLink>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const type = categories.some((c) => c.id === params.get('type')) ? params.get('type') : 'all'
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')

  const archivePool = useMemo(() => projects.filter((p) => !featuredSlugs.includes(p.slug)), [])
  const count = (c) => archivePool.filter((p) => c === 'all' || p.category === c).length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return archivePool.filter((p) => {
      if (type !== 'all' && p.category !== type) return false
      if (!q) return true
      return `${p.name} ${p.kind} ${p.pitch} ${p.stack.join(' ')}`.toLowerCase().includes(q)
    })
  }, [archivePool, type, query])

  const pickCategory = (cat) => {
    triggerHaptic('light')
    const next = new URLSearchParams(params)
    if (cat === 'all') next.delete('type')
    else next.set('type', cat)
    setParams(next, { replace: true })
  }

  return (
    <div className="page work-page">
      <header className="work-hero wrap">
        <div className="work-hero-top">
          <div className="work-hero-title" data-stagger="70">
            <h1 className="t-display" data-reveal>Work.</h1>
            <p className="t-statement work-intro" data-reveal>
              {projects.length} websites, web apps, interactive 3D explorers, AI ad films, reels and poster campaigns shipped across Kozhikode, Kerala, India, the UAE and Qatar.
            </p>
          </div>

          <dl className="work-stats glass" data-reveal>
            <div>
              <dt className="t-small muted">Shipped</dt>
              <dd className="tabular">{projects.length} builds</dd>
            </div>
            <div>
              <dt className="t-small muted">Disciplines</dt>
              <dd>Web · 3D · Video · Design</dd>
            </div>
            <div>
              <dt className="t-small muted">Markets</dt>
              <dd>Kerala · India · UAE · Qatar</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="wfeat wrap" aria-labelledby="featured-heading">
        <div className="wsec-head" data-reveal>
          <h2 id="featured-heading" className="t-h2">Selected highlights.</h2>
          <p className="muted">Web builds, interactive 3D worlds and AI ad films up close — click any card for the full breakdown or live preview.</p>
        </div>

        <div className="wfeat-grid">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} p={p} index={i} wide={i === 0 || i === featured.length - 1} />
          ))}
        </div>
      </section>

      <section id="more" className="warchive wrap section" aria-labelledby="archive-heading">
        <div className="warchive-head">
          <div className="warchive-title-wrap" data-reveal>
            <h2 id="archive-heading" className="t-h2">Complete archive.</h2>
            <p className="muted" aria-live="polite">
              {type !== 'all' || query.trim()
                ? `Showing ${filtered.length} of ${archivePool.length} archive builds.`
                : `Every other website, web app, 3D explorer, AI film, reel and poster campaign (${archivePool.length} more builds).`}
            </p>
          </div>

          <div className="warchive-controls" data-reveal>
            <div className="warchive-search glass">
              <Search aria-hidden="true" />
              <label htmlFor="work-search" className="visually-hidden">Filter projects by name or stack</label>
              <input
                id="work-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, 3D, AI video, Next.js…"
                autoComplete="off"
                spellCheck="false"
              />
              {query && (
                <button
                  type="button"
                  className="warchive-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="warchive-view glass" role="group" aria-label="Layout view">
              <button
                type="button"
                className={view === 'grid' ? 'is-active' : ''}
                aria-pressed={view === 'grid'}
                onClick={() => { triggerHaptic('light'); setView('grid') }}
                aria-label="Grid view"
              >
                <LayoutGrid aria-hidden="true" />
              </button>
              <button
                type="button"
                className={view === 'list' ? 'is-active' : ''}
                aria-pressed={view === 'list'}
                onClick={() => { triggerHaptic('light'); setView('list') }}
                aria-label="List view"
              >
                <List aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="warchive-filters" role="group" aria-label="Filter projects by category" data-reveal>
          {categories.filter((c) => count(c.id) > 0).map((c) => (
            <button
              key={c.id}
              type="button"
              className="btn btn-small"
              aria-pressed={type === c.id}
              onClick={() => pickCategory(c.id)}
            >
              {c.label} <span className="tabular warchive-count">{count(c.id)}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="warchive-empty glass">
            <p className="t-h3">Nothing matches “{query}”.</p>
            <p className="muted">Try clearing the filter or searching for a stack like React, Next.js, or Shopify.</p>
            <button
              type="button"
              className="btn btn-small"
              onClick={() => { setQuery(''); pickCategory('all') }}
            >
              Reset filters
            </button>
          </div>
        ) : view === 'grid' ? (
          <ul className="wgrid">
            {filtered.map((p) => (
              <li key={p.slug} className="wcard" data-reveal>
                <TLink
                  to={`/projects/${p.slug}`}
                  className="wcard-media"
                  style={{ '--tint': p.tint }}
                  aria-label={`${p.name} — open case study`}
                  onClick={() => triggerHaptic('light')}
                >
                  <div className="wcard-chrome" aria-hidden="true">
                    <span className="wcard-dots"><i /><i /><i /></span>
                    <span className="wcard-host">{p.url ? hostOf(p.url) : p.urlLabel || 'Preview'}</span>
                  </div>
                  <div className="wcard-img-wrap">
                    <img
                      src={p.small}
                      alt={`${p.name} ${p.video ? 'video preview' : p.category === '3d' ? '3D preview' : 'website preview'}`}
                      width="800"
                      height="500"
                      loading="lazy"
                      decoding="async"
                    />
                    {p.video && (
                      <span className="wcard-badge" aria-hidden="true">
                        <Play aria-hidden="true" /> Preview
                      </span>
                    )}
                    {p.category === '3d' && !p.video && (
                      <span className="wcard-badge" aria-hidden="true">3D</span>
                    )}
                    {p.category === 'design' && !p.video && (
                      <span className="wcard-badge" aria-hidden="true">Posters</span>
                    )}
                  </div>
                </TLink>

                <div className="wcard-body">
                  <p className="wcard-kind t-small muted">{p.kind}</p>
                  <h3 className="wcard-name">
                    <TLink to={`/projects/${p.slug}`} onClick={() => triggerHaptic('light')}>
                      {p.name}
                    </TLink>
                  </h3>
                  <p className="wcard-pitch muted">{p.pitch}</p>

                  <ul className="wcard-stack" aria-label="Built with">
                    {p.stack.slice(0, 3).map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>

                  <div className="wcard-foot">
                    <TLink
                      to={`/projects/${p.slug}`}
                      className="link t-small"
                      onClick={() => triggerHaptic('light')}
                    >
                      {p.video ? 'Watch preview' : 'Details'} <ArrowRight aria-hidden="true" />
                    </TLink>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="link t-small"
                        onClick={() => triggerHaptic('light')}
                      >
                        Visit <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="wlist">
            {filtered.map((p) => (
              <li key={p.slug} data-reveal>
                <TLink
                  to={`/projects/${p.slug}`}
                  className="wlist-row"
                  onClick={() => triggerHaptic('light')}
                >
                  <img
                    className="wlist-thumb"
                    src={p.small}
                    alt={`${p.name} thumbnail`}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="wlist-info">
                    <span className="wlist-name">{p.name}</span>
                    <span className="wlist-kind muted">{p.kind}</span>
                  </div>
                  <span className="wlist-stack muted">{p.stack.slice(0, 3).join(' · ')}</span>
                  <ArrowRight className="wlist-arrow" aria-hidden="true" />
                </TLink>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ContactBand />
    </div>
  )
}
