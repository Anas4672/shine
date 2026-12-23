import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/hero/HeroSection';
import BananaLeafSection from './components/leaf/BananaLeafSection';
import MenuSection from './components/menu/MenuSection';
import SpecialBanner from './components/sections/SpecialBanner';
import StoryGallery from './components/sections/StoryGallery';
import ReviewsSection from './components/sections/ReviewsSection';
import VisitBookingSection from './components/sections/VisitBookingSection';
import FooterSection from './components/sections/FooterSection';
import MobileStickyBar from './components/MobileStickyBar';

export default function App() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <Navbar lang={lang} onLangChange={setLang} />
      <main id="main-content">
        <HeroSection lang={lang} />
        <BananaLeafSection lang={lang} />
        <MenuSection lang={lang} />
        <SpecialBanner lang={lang} />
        <StoryGallery lang={lang} />
        <ReviewsSection lang={lang} />
        <VisitBookingSection lang={lang} />
      </main>
      <FooterSection lang={lang} />
      <MobileStickyBar lang={lang} />
    </>
  );
}
