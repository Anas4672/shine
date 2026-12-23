import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS, UI_COPY } from '../../data/restaurantData';
import './ReviewsSection.css';

export default function ReviewsSection({ lang }) {
  return (
    <section id="reviews" className="reviews-section" aria-labelledby="reviews-heading">
      <div className="container">
        <header className="reviews-header">
          <span className="reviews-badge">{UI_COPY.reviews.badge[lang]}</span>
          <h2 id="reviews-heading" className="section-title">
            {UI_COPY.reviews.title[lang]}
          </h2>
          <p className="section-subtitle">{UI_COPY.reviews.subtitle[lang]}</p>
        </header>

        <div className="reviews-grid">
          {SAMPLE_REVIEWS.map((rev) => (
            <article key={rev.id} className="review-card">
              <div className="review-card__stars" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} size={17} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="review-card__quote">
                {lang === 'ta' ? rev.quoteTa : rev.quoteEn}
              </p>
              <div className="review-card__meta">
                <p className="review-card__name">{rev.name}</p>
                <p className="review-card__tag">{lang === 'ta' ? rev.tagTa : rev.tagEn}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
