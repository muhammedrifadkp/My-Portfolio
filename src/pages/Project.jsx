import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Film, Image as ImageIcon, Lock, Play } from 'lucide-react'
import TLink from '../components/TLink'
import { GitHubIcon, WhatsAppIcon } from '../components/Icons'
import { bySlug, hostOf, projects, waLink } from '../data/site'
import NotFound from './NotFound'
import './Project.css'

export default function Project() {
  const { slug } = useParams()
  const p = bySlug[slug]
  const shot = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [reelIndex, setReelIndex] = useState(0)
  useEffect(() => {
    setPlaying(false)
    setReelIndex(0)
  }, [slug])
  if (!p) return <NotFound />
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const reels = p.videos?.length ? p.videos : p.video ? [{ label: p.name, src: p.video, aspect: p.videoAspect }] : []
  const activeReel = reels[reelIndex] || reels[0] || null
  const isVideo = reels.length > 0
  const is3D = p.category === '3d'
  const isDesign = p.category === 'design'
  const ask = isVideo
    ? `Hi Rifad, I saw ${p.name} on your portfolio. Can you create an AI film or video edit like this for my brand?`
    : is3D
      ? `Hi Rifad, I saw ${p.name} on your portfolio. Can you build an interactive 3D showcase or Blender visual like this?`
      : isDesign
        ? `Hi Rifad, I saw ${p.name} on your portfolio. Can you design ad posters or brand creatives like this for my business?`
        : `Hi Rifad, I saw ${p.name} on your portfolio. Can you build something like it for me?`
  const askLabel = isVideo
    ? 'Order a video like this'
    : is3D
      ? 'Request a 3D build like this'
      : isDesign
        ? 'Order posters like this'
        : 'Build me one like this'

  /* the window leans toward the pointer or touch, with a soft light that follows it */
  const tilt = (e) => {
    if (!shot.current) return
    const r = shot.current.getBoundingClientRect()
    const clientX = e.clientX ?? e.touches?.[0]?.clientX
    const clientY = e.clientY ?? e.touches?.[0]?.clientY
    if (clientX === undefined) return
    const x = (clientX - r.left) / r.width
    const y = (clientY - r.top) / r.height
    shot.current.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
    shot.current.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
    shot.current.style.setProperty('--gx', `${x * 100}%`)
    shot.current.style.setProperty('--gy', `${y * 100}%`)
  }
  const rest = () => {
    if (!shot.current) return
    shot.current.style.setProperty('--ry', '0deg')
    shot.current.style.setProperty('--rx', '0deg')
  }

  return (
    <article className="page proj">
      <div className="wrap">
        <TLink to="/projects" className="link proj-back"><ArrowLeft aria-hidden="true" /> All work</TLink>
        <header className="proj-head">
          <div className="proj-title" data-stagger="80">
            <p className="proj-kind" data-reveal>{p.kind}</p>
            <h1 className="t-display" data-reveal>{p.name}</h1>
          </div>
          <div className="proj-lead" data-stagger="80">
            <p className="t-statement" data-reveal>{p.pitch}</p>
            <div className="proj-actions" data-reveal>
              {p.url ? (
                <a className="btn btn-primary" href={p.url} target="_blank" rel="noreferrer">{p.ctaLabel || 'Visit the live site'} <ArrowUpRight aria-hidden="true" /></a>
              ) : isVideo ? (
                <button type="button" className="btn btn-primary" onClick={() => { setPlaying(true); shot.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }}>
                  <Play aria-hidden="true" /> Play video preview
                </button>
              ) : null}
              <a className={p.url || isVideo ? 'btn' : 'btn btn-primary'} href={waLink(ask)} target="_blank" rel="noreferrer"><WhatsAppIcon /> {askLabel}</a>
            </div>
          </div>
        </header>
      </div>

      <figure
        className={`proj-stage ${p.phone ? 'has-phone' : ''}`}
        style={{ '--tint': p.tint }}
        onPointerMove={tilt}
        onPointerLeave={rest}
        onTouchMove={tilt}
        onTouchEnd={rest}
      >
        <div ref={shot} className={`proj-window ${isVideo ? 'is-video' : ''}`} data-reveal>
          <div className="proj-bar">
            <span className="proj-dots" aria-hidden="true"><i /><i /><i /></span>
            {p.url ? (
              <a className="proj-url" href={p.url} target="_blank" rel="noreferrer"><Lock aria-hidden="true" /> {hostOf(p.url)}</a>
            ) : (
              <span className="proj-url">{isVideo ? <Film aria-hidden="true" /> : isDesign ? <ImageIcon aria-hidden="true" /> : <Lock aria-hidden="true" />} {p.urlLabel || p.name}</span>
            )}
          </div>
          {reels.length > 1 && (
            <div className="proj-reels-bar" role="tablist" aria-label="Choose a reel preview">
              {reels.map((r, i) => (
                <button
                  key={r.src}
                  type="button"
                  role="tab"
                  aria-selected={reelIndex === i}
                  className={`proj-reel-tab ${reelIndex === i ? 'is-active' : ''}`}
                  onClick={() => { setReelIndex(i); setPlaying(true) }}
                >
                  <Play aria-hidden="true" />
                  <span>{r.label}</span>
                  {r.duration && <span className="proj-reel-dur tabular">{r.duration}</span>}
                </button>
              ))}
            </div>
          )}
          {isVideo && playing && activeReel ? (
            <div className={`proj-video-wrap ${activeReel.aspect === '9/16' ? 'is-vertical' : ''}`}>
              <video
                key={activeReel.src}
                src={activeReel.src}
                poster={p.src}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            </div>
          ) : (
            <div className="proj-media">
              <img src={p.src} srcSet={`${p.small} 800w, ${p.src} 1600w`} sizes="(max-width: 900px) 92vw, 1100px" alt={`${p.name} — ${p.kind}`} width="1600" height="1000" />
              {isVideo && (
                <button
                  type="button"
                  className="proj-play-overlay"
                  onClick={() => setPlaying(true)}
                  aria-label={`Play ${activeReel?.label || p.name} video preview`}
                >
                  <span className="proj-play-btn"><Play aria-hidden="true" /></span>
                  <span className="proj-play-txt">{reels.length > 1 ? `Play ${activeReel.label}` : 'Play video preview'}</span>
                </button>
              )}
            </div>
          )}
        </div>
        {p.phone && (
          <div className="proj-phone" data-reveal>
            <img src={p.phone} alt={`${p.name} on a phone`} width="540" height="1169" loading="lazy" />
          </div>
        )}
      </figure>

      {p.gallery?.length > 0 && (
        <section className="proj-gallery wrap" aria-labelledby="proj-gallery-title" data-reveal>
          <h2 id="proj-gallery-title" className="t-h3">Campaign posters up close</h2>
          <div className={`proj-gallery-grid count-${Math.min(p.gallery.length, 3)}`}>
            {p.gallery.map((item) => (
              <figure key={item.src} className="proj-gallery-card">
                <a href={item.src} target="_blank" rel="noreferrer" aria-label={`Open full resolution: ${item.label}`}>
                  <img src={item.src} alt={`${p.name} — ${item.label}`} loading="lazy" decoding="async" />
                </a>
                <figcaption className="t-small muted">{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {p.caseStudy && (
        <section className="proj-case wrap" aria-labelledby="proj-case" data-reveal>
          <h2 id="proj-case" className="t-h3">{p.caseStudy.title}</h2>
          <p>{p.caseStudy.context}</p>
          <p>{p.caseStudy.approach}</p>
        </section>
      )}

      <div className="proj-facts wrap">
        <section aria-labelledby="proj-what" data-reveal>
          <h2 id="proj-what" className="t-h3">What it does</h2>
          <ul className="proj-list">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        </section>
        <section aria-labelledby="proj-stack" data-reveal>
          <h2 id="proj-stack" className="t-h3">Built with</h2>
          <ul className="proj-stack">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
        </section>
        <section aria-labelledby="proj-links" data-reveal>
          <h2 id="proj-links" className="t-h3">See it</h2>
          <ul className="proj-links">
            {p.url && <li><a className="link" href={p.url} target="_blank" rel="noreferrer">{hostOf(p.url)} <ArrowUpRight aria-hidden="true" /></a></li>}
            {p.extraLinks?.map((x) => (
              <li key={x.href}><a className="link" href={x.href} target="_blank" rel="noreferrer">{x.label} <ArrowUpRight aria-hidden="true" /></a></li>
            ))}
            {p.code && <li><a className="link" href={p.code} target="_blank" rel="noreferrer"><GitHubIcon width="16" height="16" /> Source on GitHub</a></li>}
            {!p.url && !p.code && <li><a className="link" href={waLink(ask)} target="_blank" rel="noreferrer">{isVideo ? 'Request full master cut' : isDesign ? 'Request print / campaign files' : 'Request a live walkthrough'} <ArrowUpRight aria-hidden="true" /></a></li>}
          </ul>
        </section>
      </div>

      <div className="wrap">
        <TLink to={`/projects/${next.slug}`} className="proj-next">
          <span className="proj-next-copy">
            <span className="muted">Next project</span>
            <span className="t-h2">{next.name} <ArrowRight aria-hidden="true" /></span>
          </span>
          <img src={next.small} alt="" width="800" height="500" loading="lazy" />
        </TLink>
      </div>
    </article>
  )
}
