import { GALLERY_PHOTOS, UI_COPY } from '../../data/restaurantData';
import './StoryGallery.css';

export default function StoryGallery({ lang }) {
  return (
    <section id="story" className="story-section" aria-labelledby="story-heading">
      <div className="container story-grid">
        <div className="story-copy">
          <span className="section-eyebrow section-eyebrow--green">
            {UI_COPY.story.eyebrow[lang]}
          </span>
          <h2 id="story-heading" className="section-title">
            {UI_COPY.story.title[lang]}
          </h2>
          <p className="story-copy__p">{UI_COPY.story.p1[lang]}</p>
          <p className="story-copy__p">{UI_COPY.story.p2[lang]}</p>
        </div>

        <div className="story-gallery">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <figure key={idx} className="story-photo-card">
              <img
                src={photo.src}
                alt={lang === 'ta' ? photo.altTa : photo.altEn}
                loading="lazy"
                width="640"
                height="480"
                className="story-photo-card__img"
              />
              <figcaption className="story-photo-card__cap">
                {lang === 'ta' ? photo.captionTa : photo.captionEn}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
