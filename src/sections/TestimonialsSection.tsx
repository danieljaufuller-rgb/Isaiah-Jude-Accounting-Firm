import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'Isaiah Jude transformed how we think about our finances. Their strategic approach gave us clarity we didn\'t know we were missing.',
    name: 'Catherine M.',
    title: 'Family Office Director, Eastern Suburbs',
  },
  {
    quote:
      'Finally, accountants who speak our language. Discreet, brilliant, and genuinely invested in our success.',
    name: 'James R.',
    title: 'CEO, Private Investment Group',
  },
  {
    quote:
      'The personal attention is remarkable. Every recommendation is tailored, every interaction is with a senior partner.',
    name: 'Eleanor T.',
    title: 'Entrepreneur & Property Investor',
  },
];

export function TestimonialsSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="bg-cream section-padding">
      <div className="container-main">
        <SectionHeader
          label="TESTIMONIALS"
          title="What Our Clients Say"
          align="center"
          variant="light"
          className="mb-16"
        />

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.name}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="bg-white p-10 border border-charcoal/5 relative transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              {/* Quote Mark */}
              <span
                className="absolute top-5 left-6 font-serif text-6xl text-gold/25 leading-none select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              {/* Quote */}
              <p className="font-serif text-lg text-charcoal leading-relaxed italic relative z-10 pt-6">
                {testimonial.quote}
              </p>

              {/* Attribution */}
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(45, 49, 66, 0.08)' }}>
                <p className="font-sans text-sm font-medium text-navy">
                  {testimonial.name}
                </p>
                <p className="font-sans text-xs text-charcoal/55 mt-0.5">
                  {testimonial.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
