import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UI_COPY } from '../../data/restaurantData';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useInView } from '../../hooks/useInView';
import CanvasErrorBoundary from '../CanvasErrorBoundary';
import BananaLeafPoster from './BananaLeafPoster';
import './BananaLeafSection.css';

gsap.registerPlugin(ScrollTrigger);

const BananaLeafCanvas = lazy(() => import('./BananaLeafCanvas'));

export default function BananaLeafSection({ lang }) {
  const sectionRef = useRef(null);
  const stepsWrapRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const { prefersReducedMotion, isLowPowerDevice, hasWebGL, ready } = useDeviceCapabilities();
  const [stageRef, isStageInView] = useInView('260px 0px');

  const courses = UI_COPY.leafMeal.courses;
  const shouldShow3D = ready && hasWebGL && !prefersReducedMotion && !isLowPowerDevice;
  const poster = <BananaLeafPoster activeStep={activeStep} />;

  useEffect(() => {
    if (prefersReducedMotion || !stepsWrapRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.leaf-step-card', stepsWrapRef.current);
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 64%',
          end: 'bottom 42%',
          onEnter: () => setActiveStep((prev) => Math.max(prev, index)),
          onEnterBack: () => setActiveStep(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="leaf-meal"
      ref={sectionRef}
      className="leaf-section"
      aria-labelledby="leaf-heading"
    >
      <div className="container">
        <header className="leaf-section__header">
          <span className="section-eyebrow section-eyebrow--green">
            {UI_COPY.leafMeal.eyebrow[lang]}
          </span>
          <h2 id="leaf-heading" className="section-title">
            {UI_COPY.leafMeal.title[lang]}
          </h2>
          <p className="section-subtitle">{UI_COPY.leafMeal.subtitle[lang]}</p>
        </header>

        <div className="leaf-layout">
          {/* Sticky 3D / SVG Banana Leaf Stage */}
          <div className="leaf-stage-col" ref={stageRef}>
            <div className="leaf-canvas-box">
              {shouldShow3D && isStageInView ? (
                <CanvasErrorBoundary fallback={poster}>
                  <Suspense fallback={poster}>
                    <BananaLeafCanvas activeStep={activeStep} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                poster
              )}
            </div>

            <div className="leaf-progress-pills" role="group" aria-label="Banana leaf courses">
              {courses.map((course, idx) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`leaf-pill ${idx <= activeStep ? 'is-served' : ''} ${
                    idx === activeStep ? 'is-active' : ''
                  }`}
                >
                  {lang === 'ta' ? course.ta : course.en.split(' ').slice(-1)[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Scroll-Driven Course Cards */}
          <div ref={stepsWrapRef} className="leaf-steps-col">
            {courses.map((course, idx) => (
              <button
                key={course.id}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`leaf-step-card ${idx <= activeStep ? 'is-served' : ''} ${
                  idx === activeStep ? 'is-active' : ''
                }`}
              >
                <span className="leaf-step-card__num">{course.step}</span>
                <div>
                  <h3 className="leaf-step-card__title">{course.en}</h3>
                  <span className="leaf-step-card__ta">{course.ta}</span>
                  <p className="leaf-step-card__desc">
                    {lang === 'ta' ? course.descTa : course.descEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
