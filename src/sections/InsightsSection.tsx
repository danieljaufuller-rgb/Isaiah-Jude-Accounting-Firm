import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { TextReveal } from '@/components/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    image: '/images/abstract-finance-1.jpg',
    category: 'TAX STRATEGY',
    title: 'The Art of Legitimate Tax Minimisation for High-Net-Worth Individuals',
    excerpt:
      'Understanding the difference between tax avoidance and tax efficiency — and why the latter is essential for wealth preservation.',
  },
  {
    image: '/images/abstract-finance-2.jpg',
    category: 'WEALTH MANAGEMENT',
    title: 'Family Trusts in 2026: Structures That Stand the Test of Time',
    excerpt:
      'How modern family offices are restructuring trusts to meet evolving Australian regulatory landscapes.',
  },
  {
    image: '/images/abstract-finance-3.jpg',
    category: 'BUSINESS GROWTH',
    title: 'Cash Flow Optimisation: Beyond the Spreadsheet',
    excerpt:
      'Why the most successful businesses treat cash flow as a strategic asset, not just an accounting metric.',
  },
];

export function InsightsSection() {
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

      // Image parallax within cards
      cards.forEach((card) => {
        const img = card.querySelector('img');
        if (img) {
          gsap.to(img, {
            y: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="insights" ref={sectionRef} className="bg-navy section-padding">
      <div className="container-main">
        {/* Section Header - Split Layout */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-gold" />
              <span className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-gold">
                INSIGHTS
              </span>
            </div>
            <TextReveal
              text="Insights"
              as="h2"
              className="font-serif text-cream leading-[1.15] tracking-[-0.01em]"
            />
            <p className="font-sans font-light text-lg text-cream/55 mt-4 max-w-lg">
              Strategic perspectives on tax, wealth, and business performance.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-sans text-sm text-cream hover:text-gold transition-colors duration-300 group shrink-0"
          >
            Read Our Latest Insights
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Article Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <div
              key={article.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="group cursor-pointer border border-gold/10 overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'rgba(248, 245, 240, 0.04)',
                opacity: reducedMotion ? 1 : 0,
              }}
            >
              {/* Image */}
              <div className="overflow-hidden aspect-video">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-7">
                <span className="font-sans text-[0.7rem] uppercase tracking-[0.1em] text-gold">
                  {article.category}
                </span>
                <h3 className="font-serif text-lg text-cream leading-snug mt-2 group-hover:text-gold transition-colors duration-300">
                  {article.title}
                </h3>
                <p className="font-sans text-sm text-cream/55 leading-relaxed mt-3">
                  {article.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
