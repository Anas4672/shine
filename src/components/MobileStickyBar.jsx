import { MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, UI_COPY, getWhatsAppOrderUrl } from '../data/restaurantData';
import './MobileStickyBar.css';

export default function MobileStickyBar({ lang }) {
  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <a
        href={BRAND_CONFIG.contact.phoneHref}
        className="mobile-sticky-bar__btn mobile-sticky-bar__btn--call"
      >
        <Phone size={17} aria-hidden="true" />
        {UI_COPY.nav.call[lang]}
      </a>
      <a
        href={getWhatsAppOrderUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-bar__btn mobile-sticky-bar__btn--wa"
      >
        <MessageCircle size={17} aria-hidden="true" />
        {UI_COPY.nav.whatsapp[lang]}
      </a>
    </div>
  );
}
