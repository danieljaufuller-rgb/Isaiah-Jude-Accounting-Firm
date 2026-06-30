import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { GoldButton } from '@/components/GoldButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface CTABannerSectionProps {
  onOpenContact: () => void;
}

export function CTABannerSection({ onOpenContact }: CTABannerSectionProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (subheadRef.current) {
        gsap.fromTo(
          subheadRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (buttonRef.current) {
        gsap.fromTo(
          buttonRef.current,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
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
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/cta-sydney-flyover.mp4" type="video/mp4" />
        </video>
      ) : (
        <div className="absolute inset-0 bg-navy" />
      )}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(10, 20, 40, 0.88) 0%, rgba(10, 20, 40, 0.78) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container-main">
        <div className="flex items-center justify-center gap-8">
          {/* Left decorative rule */}
          <div className="hidden md:block w-12 h-px bg-gold shrink-0" />

          {/* Content */}
          <div className="text-center max-w-[700px]">
            <TextReveal
              text="Ready to elevate your financial clarity?"
              as="h2"
              className="font-serif text-cream leading-[1.15] tracking-[-0.01em]"
            />
            <p
              ref={subheadRef}
              className="font-sans font-light text-lg text-cream/70 leading-relaxed mt-4"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              Begin with a confidential consultation at our Sydney offices or virtually.
            </p>
            <div
              ref={buttonRef}
              className="mt-10"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              <GoldButton onClick={onOpenContact}>
                Schedule Your Consultation
              </GoldButton>
            </div>
          </div>

          {/* Right decorative rule */}
          <div className="hidden md:block w-12 h-px bg-gold shrink-0" />
        </div>
      </div>
    </section>
  );
}
