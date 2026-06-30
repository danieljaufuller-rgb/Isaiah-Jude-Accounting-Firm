import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Image parallax
      if (imageRef.current && sectionRef.current) {
        gsap.to(imageRef.current.querySelector('img'), {
          y: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Body text fade in
      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bodyRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Signature fade in
      if (signatureRef.current) {
        gsap.fromTo(
          signatureRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: signatureRef.current,
              start: 'top 85%',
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
      id="about"
      ref={sectionRef}
      className="bg-navy section-padding"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            {/* Decorative rule */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-gold">
                ABOUT US
              </span>
            </div>

            {/* Title */}
            <TextReveal
              text="A Different Kind of Financial Partnership"
              as="h2"
              className="font-serif text-cream leading-[1.15] tracking-[-0.01em]"
            />

            {/* Body */}
            <div
              ref={bodyRef}
              className="mt-8"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              <p className="font-sans font-light text-lg leading-relaxed text-cream/80">
                Isaiah Jude was founded to deliver exceptional accounting and financial services
                with the elegance and personal attention that sophisticated clients deserve.
                Based in Sydney, we provide far more than compliance and reporting. We offer
                strategic clarity that empowers our clients to make confident decisions about
                their wealth, businesses, and future.
              </p>
              <p className="font-sans font-light text-lg leading-relaxed text-cream/80 mt-4">
                Our practice remains deliberately boutique so every client receives senior-level
                attention and tailored advice.
              </p>
            </div>

            {/* Signature */}
            <p
              ref={signatureRef}
              className="font-serif text-xl italic text-gold mt-8"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              Excellence is not a volume business.
            </p>
          </div>

          {/* Right Column - Image */}
          <div className="order-1 lg:order-2" ref={imageRef}>
            <div
              className="overflow-hidden"
              style={{ border: '1px solid rgba(201, 166, 107, 0.2)' }}
            >
              <img
                src="/images/studio-portrait.jpg"
                alt="Professional accountant portrait"
                className="w-full object-cover"
                style={{ aspectRatio: '3/4' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
