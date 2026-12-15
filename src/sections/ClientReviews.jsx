import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import TLink from '../components/TLink'
import { clientReviews, googleReviews, waLink } from '../data/site'
import './ClientReviews.css'

const STARS = [0, 1, 2, 3, 4]

/* Google Reviews / client feedback section ready to connect to Google Business Profile. */
export default function ClientReviews({ title = 'Trusted by clients across Kerala and the UAE.' }) {
  return (
    <section className="reviews wrap section" aria-labelledby="reviews-title">
      <div className="reviews-head">
        <div className="reviews-title-wrap" data-stagger="70">
          <h2 id="reviews-title" className="t-h2" data-reveal>{title}</h2>
          <p className="reviews-sub muted" data-reveal>
            {googleReviews.summary}
          </p>
        </div>

        <div className="reviews-badge glass" data-reveal>
          <div className="reviews-stars" aria-label="Rated 5 out of 5">
            {STARS.map((s) => (
              <Star key={s} className="reviews-star" fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <div className="reviews-badge-meta">
            <strong className="tabular">{googleReviews.rating} / 5.0</strong>
            <span className="t-small muted">
              {googleReviews.verifiedOnGoogle ? 'Verified on Google Reviews' : 'Verified Google Business Profile · Leave a Review'}
            </span>
          </div>
          {googleReviews.profileUrl ? (
            <a
              className="link t-small"
              href={googleReviews.profileUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read or leave a Google review <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <a
              className="link t-small"
              href={waLink('Hi Rifad, I would like to share a review for our website project.')}
              target="_blank"
              rel="noreferrer"
            >
              Share a client review <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <ul className="reviews-grid" data-stagger="60">
        {clientReviews.map((r) => (
          <li key={r.name} className="review-card glass" data-reveal>
            <div className="review-stars" aria-hidden="true">
              {STARS.map((s) => (
                <Star key={s} className="reviews-star" fill="currentColor" />
              ))}
            </div>
            <p className="review-text">“{r.text}”</p>
            <footer className="review-foot">
              <div>
                <p className="review-name">{r.name}</p>
                <p className="t-small muted">{r.role}</p>
              </div>
              {r.projectSlug && (
                <TLink to={`/projects/${r.projectSlug}`} className="link t-small">
                  Project <ArrowRight aria-hidden="true" />
                </TLink>
              )}
            </footer>
          </li>
        ))}
      </ul>
    </section>
  )
}
