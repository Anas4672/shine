import { Suspense, lazy, useState } from 'react';
import { ArrowDownRight, MessageCircle, Rotate3d, Sparkles } from 'lucide-react';
import { UI_COPY, getWhatsAppOrderUrl } from '../../data/restaurantData';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useInView } from '../../hooks/useInView';
import CanvasErrorBoundary from '../CanvasErrorBoundary';
import HeroPosterFallback from './HeroPosterFallback';
import './HeroSection.css';

const BiryaniPotCanvas = lazy(() => import('./BiryaniPotCanvas'));

export default function HeroSection({ lang }) {
  const { prefersReducedMotion, isLowPowerDevice, hasWebGL, ready } = useDeviceCapabilities();
  const [force3D, setForce3D] = useState(false);
  const [isLidOpen, setIsLidOpen] = useState(false);
  const [stageRef, isStageInView] = useInView('260px 0px');

  const shouldShow3D =
    ready && hasWebGL && !prefersReducedMotion && (!isLowPowerDevice || force3D);

  const poster = <HeroPosterFallback alt="Steaming Shine Restaurant 3D Biryani Pot" />;

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        {/* Visual 3D Biryani Pot Stage */}
        <div className="hero__stage" ref={stageRef}>
          <svg
            className="hero__curved-word"
            viewBox="0 0 600 280"
            aria-hidden="true"
          >
            <defs>
              <path id="virundhu-arc" d="M 55,245 A 255,140 0 0,1 545,245" />
            </defs>
            <text className="hero__curved-text" textAnchor="middle">
              <textPath href="#virundhu-arc" startOffset="50%">
                {UI_COPY.hero.curvedWord}
              </textPath>
            </text>
          </svg>

          <div className="hero__canvas-box">
            {shouldShow3D && isStageInView ? (
              <CanvasErrorBoundary fallback={poster}>
                <Suspense fallback={poster}>
                  <BiryaniPotCanvas
                    isLidOpen={isLidOpen}
                    onToggleLid={() => setIsLidOpen((prev) => !prev)}
                  />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              poster
            )}
          </div>

          <div className="hero__stage-meta">
            {shouldShow3D ? (
              <div className="hero__controls-row">
                <span className="hero__hint-pill">
                  <Rotate3d size={15} aria-hidden="true" />
                  {UI_COPY.hero.dragHint[lang]}
                </span>
                <button
                  type="button"
                  className="hero__lid-btn"
                  onClick={() => setIsLidOpen((prev) => !prev)}
                  aria-pressed={isLidOpen}
                >
                  {isLidOpen
                    ? lang === 'ta'
                      ? 'மூடியை மூடு'
                      : 'Lower Lid'
                    : lang === 'ta'
                      ? 'மூடியைத் திற'
                      : 'Lift Lid'}
                </button>
              </div>
            ) : (
              <>
                <span className="hero__hint-pill">{UI_COPY.hero.staticBadge[lang]}</span>
                {ready && hasWebGL && !prefersReducedMotion && (
                  <button
                    type="button"
                    className="hero__load-3d-btn"
                    onClick={() => setForce3D(true)}
                  >
                    {UI_COPY.hero.load3dBtn[lang]}
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Hero Copy & Primary Actions */}
        <div className="hero__content">
          <span className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            {UI_COPY.hero.badge[lang]}
          </span>

          <h1 id="hero-heading" className="hero__title">
            {UI_COPY.hero.title[lang]}
          </h1>

          <p className="hero__subtitle">{UI_COPY.hero.subtitle[lang]}</p>

          <div className="hero__cta-row">
            <a
              href={getWhatsAppOrderUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__btn hero__btn--primary"
            >
              <MessageCircle size={19} aria-hidden="true" />
              {UI_COPY.hero.ctaWhatsApp[lang]}
            </a>

            <a href="#menu" className="hero__btn hero__btn--secondary">
              {UI_COPY.hero.ctaMenu[lang]}
              <ArrowDownRight size={19} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__highlights">
            {UI_COPY.hero.highlights.map((item, idx) => (
              <div className="hero__stat" key={idx}>
                <span className="hero__stat-val">{item.value[lang]}</span>
                <span className="hero__stat-lbl">{item.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
