import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, UI_COPY } from '../../data/restaurantData';
import './FooterSection.css';

export default function FooterSection({ lang }) {
  return (
    <div className="site-footer-wrap">
      <svg
        className="footer-wave"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,45 C240,95 480,0 720,48 C960,95 1200,5 1440,48 L1440,90 L0,90 Z"
          fill="#3A1F14"
        />
      </svg>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <p className="footer-brand__title">{BRAND_CONFIG.name[lang]}</p>
              <p className="footer-brand__desc">{BRAND_CONFIG.address[lang]}</p>
            </div>

            <div>
              <p className="footer-enquiries__title">{UI_COPY.footer.enquiriesTitle[lang]}</p>
              <div className="footer-actions">
                <a href={BRAND_CONFIG.contact.phoneHref} className="footer-pill">
                  <Phone size={16} aria-hidden="true" />
                  {BRAND_CONFIG.contact.phoneDisplay}
                </a>
                <a
                  href={BRAND_CONFIG.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-pill"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {UI_COPY.footer.whatsappLabel[lang]}
                </a>
                <a
                  href={BRAND_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-pill"
                >
                  <Instagram size={16} aria-hidden="true" />
                  {BRAND_CONFIG.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-demo-cta">{BRAND_CONFIG.demoNote[lang]}</p>
            <p>© {new Date().getFullYear()} Shine Restaurant Demo</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
