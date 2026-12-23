import { Flame, MessageCircle } from 'lucide-react';
import { UI_COPY, getWhatsAppOrderUrl } from '../../data/restaurantData';
import './SpecialBanner.css';

export default function SpecialBanner({ lang }) {
  return (
    <section id="special" className="special-banner" aria-labelledby="special-heading">
      <div className="container">
        <div className="special-banner__card">
          <div className="special-banner__copy">
            <span className="special-banner__badge">
              <Flame size={15} aria-hidden="true" />
              {UI_COPY.special.badge[lang]}
            </span>
            <h2 id="special-heading" className="special-banner__title" style={{ marginTop: '14px' }}>
              {UI_COPY.special.title[lang]}
            </h2>
            <p className="special-banner__desc" style={{ marginTop: '10px' }}>
              {UI_COPY.special.desc[lang]}
            </p>
          </div>

          <a
            href={getWhatsAppOrderUrl(lang, UI_COPY.special.title[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="special-banner__cta"
          >
            <MessageCircle size={19} aria-hidden="true" />
            {UI_COPY.special.cta[lang]}
          </a>
        </div>
      </div>
    </section>
  );
}
