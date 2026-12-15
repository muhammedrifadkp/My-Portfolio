import TLink from '../components/TLink'
import { clientLogos } from '../data/site'
import { triggerHaptic } from '../utils/haptics'
import './ClientLogos.css'

const mid = Math.ceil(clientLogos.length / 2)
const lanes = [
  { id: 'left', dir: 'is-left', items: clientLogos.slice(0, mid) },
  { id: 'right', dir: 'is-right', items: clientLogos.slice(mid) },
]

function LogoTile({ logo, dup = false }) {
  const img = (
    <img
      className={`clogo-img clogo-${logo.fit}`}
      src={logo.src}
      alt={dup ? '' : `${logo.name} logo`}
      width={logo.width}
      height={logo.height}
      decoding="async"
    />
  )

  if (logo.slug) {
    return (
      <TLink
        to={`/projects/${logo.slug}`}
        className="clogo-tile is-link"
        aria-label={dup ? undefined : `${logo.name} — view project`}
        title={logo.name}
        tabIndex={dup ? -1 : undefined}
        onClick={() => triggerHaptic('light')}
      >
        {img}
      </TLink>
    )
  }

  return (
    <div className="clogo-tile" title={logo.name}>
      {img}
    </div>
  )
}

/* Dual-row opposite-direction infinite logo marquee of client & project brands. */
export default function ClientLogos() {
  return (
    <section className="clogos section" aria-labelledby="logos-title">
      <div className="wrap">
        <div className="clogos-head" data-stagger="80">
          <h2 id="logos-title" className="t-h2" data-reveal>
            Brands I’ve built for.
          </h2>
          <p className="clogos-lede muted" data-reveal>
            Websites, web apps, interactive 3D tours, AI ad films, reels and poster campaigns shipped from Kozhikode for businesses across Kerala, India, Qatar and the UAE.
          </p>
        </div>
      </div>

      <div className="clogos-stage" data-reveal>
        {lanes.map((lane) => (
          <div key={lane.id} className={`clogos-lane ${lane.dir}`}>
            <div className="clogos-track">
              <div className="clogos-group">
                {lane.items.map((logo) => (
                  <LogoTile key={logo.id} logo={logo} />
                ))}
              </div>
              <div className="clogos-group is-dup" aria-hidden="true">
                {lane.items.map((logo) => (
                  <LogoTile key={`${logo.id}-dup`} logo={logo} dup />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
