import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextReveal } from '@/components/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const points = [
  {
    number: '01',
    title: 'Personal Partnership',
    description: 'You work directly with experienced professionals, never juniors or call centres.',
  },
  {
    number: '02',
    title: 'Strategic Insight',
    description: 'We combine technical mastery with genuine commercial and investment understanding.',
  },
  {
    number: '03',
    title: 'Sydney-Based Expertise',
    description: 'Deep knowledge of Australian tax law paired with an international perspective.',
  },
  {
    number: '04',
    title: 'Discretion & Excellence',
    description: 'We serve a select clientele who value privacy, sophistication, and results.',
  },
];

export function WhyChooseSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const pointsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = pointsRef.current.filter(Boolean) as HTMLDivElement[];
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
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
    <section ref={sectionRef} className="bg-navy section-padding">
      <div className="container-main">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-gold">
              WHY US
            </span>
          </div>
          <TextReveal
            text="Why Clients Choose Isaiah Jude"
            as="h2"
            className="font-serif text-cream leading-[1.15] tracking-[-0.01em]"
          />
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {points.map((point, i) => (
            <div
              key={point.number}
              ref={(el) => { pointsRef.current[i] = el; }}
              style={{ opacity: reducedMotion ? 1 : 0 }}
            >
              <span className="font-serif text-5xl text-gold/20 block mb-4">
                {point.number}
              </span>
              <h3 className="font-serif text-lg text-cream mb-2">
                {point.title}
              </h3>
              <p className="font-sans text-sm text-cream/55 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
