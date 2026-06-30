import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTextSplit } from '@/hooks/useTextSplit';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  trigger?: 'scroll' | 'pin';
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  pinSectionRef?: React.RefObject<HTMLElement | null>;
  childrenAfter?: React.ReactNode;
}

export function TextReveal({
  text,
  className = '',
  trigger = 'scroll',
  delay = 0,
  as: Tag = 'h2',
  pinSectionRef,
  childrenAfter,
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();
  const { lines, measureRef, containerRef } = useTextSplit(text, !reducedMotion);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const innerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reducedMotion) return;
    if (lines.length === 0) return;
    if (hasAnimated.current && trigger === 'scroll') return;

    // Wait for next frame so DOM is ready
    const raf = requestAnimationFrame(() => {
      const lineElements = lineRefs.current.filter(Boolean) as HTMLSpanElement[];
      const innerElements = innerRefs.current.filter(Boolean) as HTMLSpanElement[];

      if (lineElements.length === 0 || innerElements.length === 0) return;

      // Set initial state
      gsap.set(lineElements, {
        xPercent: -101,
        skewX: -6,
        transformOrigin: '100% 0%',
      });
      gsap.set(innerElements, {
        xPercent: 101,
        skewX: 6,
        transformOrigin: '0% 100%',
      });

      if (trigger === 'pin' && pinSectionRef?.current) {
        // Pinned scroll-driven variant
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinSectionRef.current,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: true,
          },
        });

        lineElements.forEach((line, i) => {
          const inner = innerElements[i];
          const pos = i * 0.1;

          tl.to(line, {
            xPercent: 0,
            skewX: 0,
            duration: 0.6,
            ease: 'power2.inOut',
          }, pos);
          tl.to(inner, {
            xPercent: 0,
            skewX: 0,
            duration: 0.6,
            ease: 'power2.inOut',
          }, pos + 0.1);
        });

        if (childrenAfter && containerRef.current) {
          const childEls = containerRef.current.querySelectorAll('.reveal-child');
          if (childEls.length > 0) {
            tl.fromTo(
              childEls,
              { opacity: 0, y: 30 },
              { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
              0.4
            );
          }
        }
      } else {
        // Standard scroll-triggered variant
        const tl = gsap.timeline({
          delay,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });

        lineElements.forEach((line, i) => {
          const inner = innerElements[i];

          tl.to(line, {
            xPercent: 0,
            skewX: 0,
            duration: 1,
            ease: 'power2.inOut',
          }, i * 0.1);
          tl.to(inner, {
            xPercent: 0,
            skewX: 0,
            duration: 1,
            ease: 'power2.inOut',
          }, i * 0.1 + 0.4);
        });
      }

      hasAnimated.current = true;
    });

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [lines, trigger, delay, reducedMotion, pinSectionRef, childrenAfter]);

  // Hidden measurement element
  const measureElement = (
    <div
      ref={measureRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        visibility: 'hidden',
        pointerEvents: 'none',
        width: '100%',
        fontFamily: 'inherit',
        fontSize: 'inherit',
        fontWeight: 'inherit',
        fontStyle: 'inherit',
        letterSpacing: 'inherit',
        lineHeight: 'inherit',
        textTransform: 'inherit',
      }}
    >
      {text}
    </div>
  );

  if (reducedMotion) {
    return (
      <div ref={containerRef} className="text-reveal-container">
        {measureElement}
        <Tag className={className}>{text}</Tag>
        {childrenAfter}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="text-reveal-container">
      {measureElement}
      <Tag className={className}>
        {lines.map((line, i) => (
          <span
            key={i}
            ref={(el) => { lineRefs.current[i] = el; }}
            className="line"
          >
            <span
              ref={(el) => { innerRefs.current[i] = el; }}
              className="line-inner"
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
      {childrenAfter && (
        <div className="reveal-child">{childrenAfter}</div>
      )}
    </div>
  );
}
