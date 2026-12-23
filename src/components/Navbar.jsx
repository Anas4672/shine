import { Flame } from 'lucide-react';
import { BRAND_CONFIG, UI_COPY } from '../data/restaurantData';
import './Navbar.css';

export default function Navbar({ lang, onLangChange }) {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label={BRAND_CONFIG.name[lang]}>
          <span className="navbar__logo" aria-hidden="true">
            <Flame size={19} strokeWidth={2.4} />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__title">{BRAND_CONFIG.name[lang]}</span>
            <span className="navbar__subtitle">Demo • Tamil Nadu</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          <a href="#leaf-meal" className="navbar__link">
            {UI_COPY.nav.leafMeal[lang]}
          </a>
          <a href="#menu" className="navbar__link">
            {UI_COPY.nav.menu[lang]}
          </a>
          <a href="#story" className="navbar__link">
            {UI_COPY.nav.story[lang]}
          </a>
          <a href="#booking" className="navbar__link">
            {UI_COPY.nav.book[lang]}
          </a>
        </nav>

        <div className="navbar__actions">
          <div className="lang-switch" role="group" aria-label="Language switcher">
            <button
              type="button"
              className="lang-switch__btn"
              aria-pressed={lang === 'en'}
              onClick={() => onLangChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-switch__btn"
              aria-pressed={lang === 'ta'}
              onClick={() => onLangChange('ta')}
            >
              தமிழ்
            </button>
          </div>

          <a href="#booking" className="navbar__book-btn">
            {UI_COPY.nav.book[lang]}
          </a>
        </div>
      </div>
    </header>
  );
}
