import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { GoldButton } from './GoldButton';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

interface NavigationProps {
  onOpenContact: () => void;
}

export function Navigation({ onOpenContact }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileLinksRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 'top -100px',
      onUpdate: (self) => {
        setScrolled(self.progress > 0);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  useEffect(() => {
    if (mobileOpen && mobileMenuRef.current) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );

      mobileLinksRef.current.forEach((link, i) => {
        if (link) {
          gsap.fromTo(
            link,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, delay: 0.1 + i * 0.08, ease: 'power2.out' }
          );
        }
      });
    }
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-[1000] transition-all duration-300"
        style={{
          height: 72,
          backgroundColor: scrolled ? 'rgba(10, 20, 40, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201, 166, 107, 0.15)' : '1px solid transparent',
        }}
      >
        <div className="container-main h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex flex-col"
          >
            <span className="font-serif text-xl text-cream tracking-normal">
              Isaiah Jude
            </span>
            <span className="font-sans font-light text-[0.7rem] uppercase tracking-[0.12em] text-[rgba(248,245,240,0.55)]">
              Accounting & Financial Services
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative font-sans text-sm text-cream tracking-[0.04em] py-2 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-200 ease-out group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <GoldButton onClick={onOpenContact}>
              Book Consultation
            </GoldButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-cream p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-[999] bg-navy flex flex-col items-center justify-center gap-8"
        >
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              ref={(el) => { if (el) mobileLinksRef.current[i] = el; }}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-serif text-2xl text-cream tracking-normal"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4">
            <GoldButton onClick={() => { setMobileOpen(false); onOpenContact(); }}>
              Book Consultation
            </GoldButton>
          </div>
        </div>
      )}
    </>
  );
}
