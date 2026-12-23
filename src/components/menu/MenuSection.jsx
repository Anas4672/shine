import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, UI_COPY, getWhatsAppOrderUrl } from '../../data/restaurantData';
import './MenuSection.css';

function TiltMenuCard({ item, lang }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(
      x * 8
    ).toFixed(2)}deg) translateY(-4px)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  const dietLabel = item.isVeg
    ? UI_COPY.menu.vegLabel[lang]
    : UI_COPY.menu.nonVegLabel[lang];

  return (
    <article
      ref={cardRef}
      className="menu-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="menu-card__media">
        <img
          src={item.image}
          alt={`${item.nameEn} (${item.nameTa})`}
          loading="lazy"
          width="640"
          height="400"
          className="menu-card__img"
        />
        {item.badgeEn && (
          <span className="menu-card__tag">
            {lang === 'ta' ? item.badgeTa : item.badgeEn}
          </span>
        )}
        <span className="menu-card__price-badge">₹{item.price}</span>
      </div>

      <div className="menu-card__body">
        <div className="menu-card__top">
          <div className="menu-card__titles">
            <h3 className="menu-card__en">{item.nameEn}</h3>
            <p className="menu-card__ta">{item.nameTa}</p>
          </div>
          <span
            className={`diet-mark ${item.isVeg ? 'diet-mark--veg' : 'diet-mark--nonveg'}`}
            title={dietLabel}
            aria-label={dietLabel}
          />
        </div>

        <p className="menu-card__desc">{lang === 'ta' ? item.descTa : item.descEn}</p>

        <div className="menu-card__footer">
          <span className="menu-card__diet-txt">{dietLabel}</span>
          <a
            href={getWhatsAppOrderUrl(lang, `${item.nameEn} (₹${item.price})`)}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-card__order"
          >
            <MessageCircle size={14} aria-hidden="true" />
            {UI_COPY.menu.orderBtn[lang]}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function MenuSection({ lang }) {
  const [activeCategory, setActiveCategory] = useState('tiffin');
  const items = MENU_ITEMS[activeCategory] || [];

  const handleTabKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % MENU_CATEGORIES.length
        : (idx - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    setActiveCategory(MENU_CATEGORIES[nextIdx].id);
  };

  return (
    <section id="menu" className="menu-section" aria-labelledby="menu-heading">
      <div className="container">
        <header className="menu-section__header">
          <span className="section-eyebrow section-eyebrow--red">
            {UI_COPY.menu.eyebrow[lang]}
          </span>
          <h2 id="menu-heading" className="section-title">
            {UI_COPY.menu.title[lang]}
          </h2>
          <p className="section-subtitle">{UI_COPY.menu.subtitle[lang]}</p>
        </header>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories">
          {MENU_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`panel-${cat.id}`}
              id={`tab-${cat.id}`}
              className="menu-tab"
              onClick={() => setActiveCategory(cat.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {lang === 'ta' ? cat.ta : cat.en}
            </button>
          ))}
        </div>

        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="menu-grid"
        >
          {items.map((item) => (
            <TiltMenuCard key={item.id} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
