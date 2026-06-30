import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { WhyChooseSection } from '@/sections/WhyChooseSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { InsightsSection } from '@/sections/InsightsSection';
import { CTABannerSection } from '@/sections/CTABannerSection';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [contactOpen, setContactOpen] = useState(false);
  useLenis(!reducedMotion);

  return (
    <div className="relative">
      <Navigation onOpenContact={() => setContactOpen(true)} />
      <main>
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <InsightsSection />
        <CTABannerSection onOpenContact={() => setContactOpen(true)} />
      </main>
      <Footer />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
