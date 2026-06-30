import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import { GoldButton } from '@/components/GoldButton';
import { OutlineButton } from '@/components/OutlineButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      // Video fade in
      if (videoRef.current) {
        gsap.set(videoRef.current, { opacity: 0 });
        tl.to(videoRef.current, { opacity: 1, duration: 1.5, ease: 'power2.out' });
      }

      // Tagline fade in
      if (taglineRef.current) {
        gsap.set(taglineRef.current, { opacity: 0, y: 20 });
        tl.to(taglineRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5');
      }

      // Subheadline fade in
      if (subheadRef.current) {
        gsap.set(subheadRef.current, { opacity: 0, y: 20 });
        tl.to(subheadRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.3');
      }

      // CTAs fade in
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { opacity: 0, y: 15 });
        tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');
      }

      // Scroll indicator
      if (scrollIndicatorRef.current) {
        gsap.set(scrollIndicatorRef.current, { opacity: 0 });
        tl.to(scrollIndicatorRef.current, { opacity: 0.5, duration: 0.6 }, '-=0.2');
      }
    }, sectionRef);

    // Fade out scroll indicator on scroll
    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        const scrollY = window.scrollY;
        scrollIndicatorRef.current.style.opacity = scrollY > 100 ? '0' : '0.5';
        scrollIndicatorRef.current.style.transition = 'opacity 0.3s ease';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: 600 }}
    >
      {/* Video Background */}
      {!reducedMotion ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/sydney-skyline-static.jpg"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/sydney-skyline-dusk.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/sydney-skyline-static.jpg)' }}
        />
      )}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(10, 20, 40, 0.5) 0%, rgba(10, 20, 40, 0.65) 60%, rgba(10, 20, 40, 0.85) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <div className="text-center max-w-[800px]">
          {/* Tagline - now larger and primary */}
          <p
            ref={taglineRef}
            className="font-serif text-gold mb-6"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              opacity: reducedMotion ? 1 : 0,
            }}
          >
            Discreet. Strategic. Personal.
          </p>

          {/* Sub-headline */}
          <p
            ref={subheadRef}
            className="font-sans font-light text-cream/80 leading-relaxed mt-6 mx-auto max-w-[640px]"
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              opacity: reducedMotion ? 1 : 0,
            }}
          >
            Boutique accounting and financial consultancy for high-net-worth individuals,
            family offices, and ambitious businesses across Sydney.
          </p>

          {/* CTAs */}
          <div
            ref={ctaRef}
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
            style={{ opacity: reducedMotion ? 1 : 0 }}
          >
            <GoldButton onClick={onOpenContact}>
              Book a Private Consultation
            </GoldButton>
            <OutlineButton onClick={onOpenContact}>
              Discover Our Approach
            </OutlineButton>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce-subtle"
        style={{ opacity: reducedMotion ? 0.5 : 0 }}
      >
        <ChevronDown className="text-cream/50" size={20} />
      </div>
    </section>
  );
}
