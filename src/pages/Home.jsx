import { useEffect } from 'react';
import Nav from '../components/aurore/Nav';
import HeroSection from '../components/aurore/HeroSection';
import MarqueeStrip from '../components/aurore/MarqueeStrip';
import TrustSection from '../components/aurore/TrustSection';
import PhilosophySection from '../components/aurore/PhilosophySection';
import TreatmentsSection from '../components/aurore/TreatmentsSection';
import PricingSection from '../components/aurore/PricingSection';
import TeamSection from '../components/aurore/TeamSection';
import ProcessSection from '../components/aurore/ProcessSection';
import BeforeAfterSection from '../components/aurore/BeforeAfterSection';
import FAQSection from '../components/aurore/FAQSection';
import LocationSection from '../components/aurore/LocationSection';
import TestimonialSection from '../components/aurore/TestimonialSection';
import ContactSection from '../components/aurore/ContactSection';
import Footer from '../components/aurore/Footer';
import FloatingBookButton from '../components/aurore/FloatingBookButton';

export default function Home() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Jost:wght@300;400&display=swap';
    document.head.appendChild(link);

    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'AURORE Aesthetics & Wellness — Advanced Botox & skin treatments in Dallas, TX. Board-certified practitioners delivering natural results.';
    document.head.appendChild(meta);

    document.title = 'AURORE Aesthetics & Wellness — Botox & Skin Treatments Dallas';

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link);
      if (document.head.contains(meta)) document.head.removeChild(meta);
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#FAF7F2', fontFamily: "'Jost', sans-serif", color: '#3D3530', overflowX: 'hidden' }}>
      <Nav />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <TrustSection />
        <PhilosophySection />
        <TreatmentsSection />
        <PricingSection />
        <TeamSection />
        <ProcessSection />
        <BeforeAfterSection />
        <FAQSection />
        <LocationSection />
        <TestimonialSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingBookButton />
    </div>
  );
}