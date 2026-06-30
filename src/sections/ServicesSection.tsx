import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Shield, TrendingUp, Landmark, ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: FileText,
    title: 'Bookkeeping & Management Reporting',
    description:
      'Timely, accurate financial information presented in a way that actually informs decisions. Cloud systems tailored to your lifestyle and business rhythm.',
  },
  {
    icon: Shield,
    title: 'Tax Planning & Compliance',
    description:
      'Proactive Australian tax strategies for individuals, family trusts, companies, and SMSFs. We focus on legitimate tax minimisation while maintaining full compliance.',
  },
  {
    icon: TrendingUp,
    title: 'Financial Strategy & Advisory',
    description:
      'Cash flow optimisation, investment analysis, business growth planning, and exit strategy support. Forward-thinking guidance for wealth creation and preservation.',
  },
  {
    icon: Landmark,
    title: 'Accounting & Assurance Services',
    description:
      'Statutory financial statements, audits, due diligence, business valuations, and corporate secretarial services.',
  },
];

export function ServicesSection() {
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
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="services" ref={sectionRef} className="bg-cream section-padding">
      <div className="container-main">
        <SectionHeader
          label="OUR SERVICES"
          title="Our Services"
          intro="Comprehensive yet personalised solutions designed for complex financial needs."
          align="center"
          variant="light"
          className="mb-16"
        />

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="bg-white p-8 lg:p-10 border border-charcoal/5 transition-all duration-300 hover:-translate-y-1 hover:bg-[rgba(201,166,107,0.06)] group"
                style={{
                  opacity: reducedMotion ? 1 : 0,
                  borderLeft: '2px solid transparent',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor = '#C9A66B';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderLeftColor = 'transparent';
                }}
              >
                <Icon className="text-gold mb-5" size={28} strokeWidth={1.5} />
                <h3 className="font-serif text-xl text-navy mb-3 leading-tight">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-charcoal leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-sans text-sm text-navy hover:text-gold transition-colors duration-300 group"
          >
            View detailed service information
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
