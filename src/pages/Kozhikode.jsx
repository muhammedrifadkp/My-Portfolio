import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import TLink from '../components/TLink'
import { WhatsAppIcon } from '../components/Icons'
import { bySlug, process as steps, profile, projects, waLink } from '../data/site'
import ClientReviews from '../sections/ClientReviews'
import Faq from '../sections/Faq'
import ContactBand from '../sections/ContactBand'
import './Kozhikode.css'

const localProof = ['3n-lab-design', 'downtown-3d', 'pontis-flow', 'plotfound-reels', 'live-mobile', 'plotfound-posters'].map((s) => bySlug[s])

const serviceAreas = [
  'Theekkuni & Cherapuram',
  'Kuttiady & Nadapuram',
  'Vadakara',
  'Mavoor Road & RP Mall',
  'Nadakkavu & Calicut Beach',
  'UL CyberPark & Govt Cyberpark',
  'Quilandy & Balussery',
  'Thamarassery & Feroke',
  'Malappuram & Kannur',
  'Thrissur & Kochi',
  'Dubai, Abu Dhabi & Sharjah (UAE)',
]

const offerings = [
  {
    num: '01',
    title: 'Business & clinic websites',
    when: '2 – 3 weeks',
    text: 'Fast, mobile-first websites for clinics, repair centres, agencies and service businesses in Kozhikode and across Kerala, with WhatsApp enquiries and local Google SEO set up from day one.',
    tags: ['Next.js / Astro', 'Local SEO', 'WhatsApp enquiries'],
  },
  {
    num: '02',
    title: 'E-commerce & B2B online stores',
    when: '3 – 5 weeks',
    text: 'Shopify, Next.js or Cloudflare edge storefronts with dealer-gated GST pricing, product finders, carts, WhatsApp checkout and live order tracking.',
    tags: ['Shopify & Custom', 'B2B dealer pricing', 'Order tracking'],
  },
  {
    num: '03',
    title: 'Custom web apps, CRMs & portals',
    when: '1 – 3 months',
    text: 'Installable PWAs, role-based operations dashboards, quotation builders, attendance portals and APIs using React, Next.js, Node.js, Cloudflare D1 and MongoDB.',
    tags: ['React / Hono / MERN', 'Role-based auth', 'Offline PWA & PDFs'],
  },
  {
    num: '04',
    title: 'Interactive 3D explorers & Blender visuals',
    when: '1 – 2 weeks',
    text: 'Shareable Three.js 3D architectural tours with floor cutaways, walk mode and day/night lighting, plus parametric Blender Cycles renders for architects, cafes and venues.',
    tags: ['Three.js WebGL', 'Blender 5 Cycles', 'Walk mode & Day/Night'],
  },
  {
    num: '05',
    title: 'AI ad films, Reels & brand ad posters',
    when: '1 – 7 days',
    text: '16:9 Malayalam and English AI brand & hospital commercials (Google Flow / Veo), beat-synced showroom and interior reels, Remotion motion-graphics explainers and bilingual print/social ad posters.',
    tags: ['AI Ad Films', 'Instagram Reels', 'Brand Posters'],
  },
  {
    num: '06',
    title: 'Redesigns, speed & SEO upgrades',
    when: '1 – 2 weeks',
    text: 'Replace slow WordPress or template sites with lightweight, prerendered pages engineered for Core Web Vitals, clean URLs and rich Google structured data.',
    tags: ['Core Web Vitals', 'JSON-LD schema', 'Clean UX'],
  },
]

const reasons = [
  {
    title: 'One developer, no agency hand-offs',
    text: 'You speak directly with the engineer writing the code over WhatsApp, a quick call, or an in-person meeting in Kozhikode.',
  },
  {
    title: 'Engineered for speed and Google Search',
    text: 'Every site ships with static prerendering or edge SSR, compressed WebP/AVIF media, clean URLs, sitemaps and linked schema instead of bloated page-builder themes.',
  },
  {
    title: 'Proven across Kozhikode, Kerala and the Gulf',
    text: 'Explore live work built for 3N Lab.Design, PlotFound, Zairo Green Energy, Better Interiors, Live Mobile, Rasdent, Future Energies & Pontis in Kozhikode, plus brands in Chennai, Dubai, Sharjah and Qatar.',
  },
  {
    title: 'Clear scope and ongoing support',
    text: 'You get a written plan, timeline and fixed scope before work starts, plus direct post-launch support for updates, fixes and new pages.',
  },
]

export default function Kozhikode() {
  return (
    <div className="page kzk">
      <header className="kzk-hero wrap">
        <div className="kzk-hero-copy" data-stagger="80">
          <p className="kzk-badge chip" data-reveal>
            <MapPin aria-hidden="true" /> Kozhikode (Calicut), Kerala
          </p>
          <h1 className="t-h2 kzk-title" data-reveal>
            Freelance web developer in Kozhikode.
          </h1>
          <p className="t-statement kzk-lede" data-reveal>
            I’m Muhammed Rifad KP, a freelance web developer, 3D creator and AI video producer in Calicut building fast business websites, custom apps, interactive 3D tours, AI ad films and reels for clients across Kozhikode, Kerala and the UAE.
          </p>
          <div className="kzk-actions" data-reveal>
            <a
              className="btn btn-primary"
              href={waLink('Hi Rifad, I am looking for a freelance web developer in Kozhikode.')}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Discuss your website
            </a>
            <TLink to="/projects" className="btn">
              See {projects.length} projects <ArrowRight aria-hidden="true" />
            </TLink>
          </div>
        </div>

        <aside className="kzk-card glass" data-reveal>
          <p className="kzk-card-label t-small">Direct from Calicut</p>
          <dl className="kzk-facts">
            <div>
              <dt className="muted t-small">Developer</dt>
              <dd>{profile.name}</dd>
            </div>
            <div>
              <dt className="muted t-small">Location</dt>
              <dd>{profile.address.formatted}</dd>
            </div>
            <div>
              <dt className="muted t-small">Service area</dt>
              <dd>Kozhikode, Kerala, India, UAE &amp; Qatar</dd>
            </div>
            <div>
              <dt className="muted t-small">Core stack</dt>
              <dd>Next.js, React, Three.js, Blender 5, Google Flow (Veo), Remotion</dd>
            </div>
            <div>
              <dt className="muted t-small">Typical launch</dt>
              <dd>2 to 4 weeks for business websites</dd>
            </div>
          </dl>
          <div className="kzk-card-foot">
            <a className="link" href={profile.mapsUrl} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight aria-hidden="true" /></a>
            <a className="link" href={profile.phoneHref}>Call {profile.phone}</a>
            <TLink className="link" to="/contact">Project form <ArrowRight aria-hidden="true" /></TLink>
          </div>
        </aside>
      </header>

      <section className="kzk-offers wrap section" aria-labelledby="kzk-offers-title">
        <div className="kzk-head" data-stagger="70">
          <h2 id="kzk-offers-title" className="t-h2" data-reveal>Web development services in Kozhikode.</h2>
          <p className="kzk-sub" data-reveal>
            Whether you run a clinic in Kuttiady, a shop on Mavoor Road, a solar business in Vadakara or a growing brand in Dubai, each site is engineered to load fast on mobile data and turn visitors into WhatsApp enquiries and orders.
          </p>
        </div>

        <ul className="kzk-grid" data-stagger="70">
          {offerings.map((o) => (
            <li key={o.num} className="kzk-offer glass" data-reveal>
              <div className="kzk-offer-top">
                <span className="kzk-num tabular">{o.num}</span>
                <span className="t-small muted">{o.when}</span>
              </div>
              <h3 className="t-h3">{o.title}</h3>
              <p>{o.text}</p>
              <ul className="kzk-tags" aria-label="Included">
                {o.tags.map((t) => <li key={t} className="chip">{t}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="kzk-why section" aria-labelledby="kzk-why-title">
        <div className="wrap kzk-why-box">
          <div className="kzk-why-head" data-stagger="70">
            <h2 id="kzk-why-title" className="t-h2" data-reveal>Why work directly with a local freelancer.</h2>
            <p className="kzk-sub" data-reveal>
              Every project follows a clear four-step build process, from planning and live preview links to domain setup, Google Search Console indexing and ongoing care.
            </p>
          </div>
          <ol className="kzk-reasons" data-stagger="60">
            {reasons.map((r, i) => (
              <li key={r.title} className="kzk-reason" data-reveal>
                <span className="kzk-num tabular">0{i + 1}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="kzk-areas" data-reveal>
            <h3 className="kzk-areas-title">Areas served in Kozhikode, Kerala &amp; the Gulf</h3>
            <ul className="kzk-area-chips">
              {serviceAreas.map((area) => (
                <li key={area} className="chip">{area}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="kzk-proof wrap section" aria-labelledby="kzk-proof-title">
        <div className="kzk-proof-head" data-stagger="70">
          <h2 id="kzk-proof-title" className="t-h2" data-reveal>Projects built in Kozhikode, Kerala and the UAE.</h2>
          <TLink to="/projects" className="link" data-reveal>
            Explore all {projects.length} projects <ArrowRight aria-hidden="true" />
          </TLink>
        </div>
        <ul className="kzk-work-grid" data-stagger="60">
          {localProof.map((p) => (
            <li key={p.slug} className="kzk-work-card" data-reveal>
              <TLink to={`/projects/${p.slug}`} className="kzk-work-shot">
                <img src={p.small} alt={`${p.name} — ${p.kind}`} width="800" height="500" loading="lazy" decoding="async" />
              </TLink>
              <div className="kzk-work-body">
                <p className="t-small muted">{p.kind}</p>
                <h3>
                  <TLink to={`/projects/${p.slug}`}>{p.name}</TLink>
                </h3>
                <p className="kzk-work-pitch">{p.pitch}</p>
                <div className="kzk-work-links">
                  <TLink to={`/projects/${p.slug}`} className="link">
                    Case study <ArrowRight aria-hidden="true" />
                  </TLink>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer" className="link">
                      Live site <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ClientReviews title="Google Reviews & client feedback." />

      <section className="kzk-steps wrap section" aria-labelledby="kzk-steps-title">
        <h2 id="kzk-steps-title" className="t-h2" data-reveal>How we start.</h2>
        <ol className="kzk-step-list" data-stagger="70">
          {steps.map((s, i) => (
            <li key={s.title} className="kzk-step" data-reveal>
              <span className="kzk-num tabular">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Faq title="Kozhikode web development FAQ." />
      <ContactBand title="Need a web developer in Kozhikode?" />
    </div>
  )
}
