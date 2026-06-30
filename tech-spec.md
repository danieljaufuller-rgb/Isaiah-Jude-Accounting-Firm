# Technical Specification

## Dependencies

### Production

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| gsap | ^3.12.0 | Animation engine (text reveals, scroll triggers, timelines) |
| lenis | ^1.2.0 | Smooth scroll with momentum |
| lucide-react | ^0.468.0 | Icon system |
| tailwindcss | ^4.0.0 | Utility-first CSS |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite integration |

### Dev

| Package | Version | Purpose |
|---------|---------|---------|
| vite | ^6.0.0 | Build tool |
| @vitejs/plugin-react | ^4.3.0 | React support for Vite |
| typescript | ^5.7.0 | Type checking |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | React DOM type definitions |

### External Resources

| Resource | Purpose |
|----------|---------|
| Google Fonts: Playfair Display (400, 500), Inter (300, 400, 500) | Typography |

No shadcn/ui components needed — the design is fully bespoke with no standard UI patterns (forms, dialogs, data tables). All components are custom-built.

---

## Component Inventory

### Layout Components

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navigation | Custom | Once | Fixed nav bar with scroll-aware background transition, mobile hamburger overlay |
| Footer | Custom | Once | Three-column footer with contact details and legal links |
| SectionLayout | Custom | Multiple | Wrapper for consistent section padding, max-width, and entrance animations. Accepts `background`, `children`, `id` props. |

### Section Components

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Full-viewport video background with overlay, staggered entrance animations |
| AboutSection | Custom | Two-column (text + image), uses PinnedTextReveal for title |
| ServicesSection | Custom | Section header + 4-column card grid |
| WhyChooseSection | Custom | Section header + 4-column numbered points grid |
| TestimonialsSection | Custom | Section header + 3-column testimonial card grid |
| InsightsSection | Custom | Split header (title left, CTA right) + 3-column article card grid |
| CTABannerSection | Custom | Centered headline + CTA with decorative rules |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| TextReveal | Custom | HeroSection, AboutSection, ServicesSection, WhyChooseSection, TestimonialsSection, InsightsSection, CTABannerSection | Multi-line text reveal animation. Two modes: `trigger="scroll"` (IntersectionObserver, default) and `trigger="pin"` (ScrollTrigger scrub, used only in About). Handles manual line splitting in React. |
| SectionHeader | Custom | ServicesSection, TestimonialsSection | Decorative rule + label + title block. Configurable alignment (left/center). |
| ServiceCard | Custom | ServicesSection | Icon + title + description card with hover effects |
| TestimonialCard | Custom | TestimonialsSection | Quote + attribution card with decorative quote mark |
| InsightCard | Custom | InsightsSection | Image + category + title + excerpt card with image parallax |
| GoldButton | Custom | Multiple | Primary gold button with hover lift and shadow |
| OutlineButton | Custom | Multiple | Secondary outline button with hover fill |

### Hooks

| Hook | Purpose |
|------|---------|
| useLenis | Initialize and expose Lenis instance, sync with GSAP ticker and ScrollTrigger |
| useTextSplit | Measure rendered text and split into explicit line spans. Returns refs and split state. Core dependency of TextReveal. |
| useReducedMotion | Detect `prefers-reduced-motion: reduce` media query |

---

## Animation Implementation

| Animation | Library | Approach | Complexity |
|-----------|---------|----------|------------|
| Multi-line text reveal (standard) | GSAP + ScrollTrigger | `useTextSplit` measures line breaks, wraps each line in overflow-hidden container with inner span. GSAP `fromTo` animates line container and inner from offset/skew to natural position. ScrollTrigger with `start: 'top 80%'`. | **High** |
| Multi-line text reveal (pinned scrub) | GSAP + ScrollTrigger | Same splitting mechanism, but section is `pin: true` with `scrub: true` over `end: '+=150%'`. Timeline staggers line reveals, then fades in description. | **High** |
| Hero entrance sequence | GSAP timeline | Single timeline: video fade (1.5s) → tagline fade+translateY (0.8s) → headline TextReveal → subheadline fade → CTAs fade. Sequential delays. | **Medium** |
| Section entrance (default) | GSAP + ScrollTrigger | `gsap.from` with opacity 0, y: 40, stagger 0.15s. Applied via SectionLayout wrapper. | **Low** |
| Card stagger entrance | GSAP + ScrollTrigger | `gsap.from` with opacity 0, y: 30, stagger 0.12s. Trigger `start: 'top 75%'`. | **Low** |
| Nav background transition | GSAP ScrollTrigger | ScrollTrigger with `start: 'top -100px'` toggles class that changes background from transparent to `rgba(10,20,40,0.95)` with backdrop-blur. | **Low** |
| About image parallax | GSAP ScrollTrigger | `scrub: true` on image element, `y: -20` to `y: 20` over section scroll range. | **Low** |
| Insight image parallax | GSAP ScrollTrigger | `scrub: true` on image within container, `y: -10` to `y: 10`. | **Low** |
| Hero scroll indicator bounce | CSS @keyframes | Infinite `translateY(0)` to `translateY(8px)`, 2s ease-in-out. Fade out via opacity transition when scroll > 100px. | **Low** |
| Mobile menu overlay | GSAP | Overlay slides down (400ms ease). Links stagger in with 0.08s delay. | **Low** |
| Service card hover | CSS transitions | `translateY(-4px)`, background shift, border-left appearance. 300ms ease. | **Low** |
| Button hover | CSS transitions | `translateY(-2px)`, box-shadow, background lightening. 300ms cubic-bezier. | **Low** |
| Nav link underline | CSS transitions | `width: 0%` to `width: 100%` on pseudo-element. 200ms ease. | **Low** |
| Smooth scrolling | Lenis | Global instance synced with GSAP ticker. Anchor links call `lenis.scrollTo()`. | **Low** |

---

## State & Logic Plan

### Text Splitting Architecture

The multi-line text reveal is the most complex logic in the project. React has no native equivalent to GSAP's SplitText plugin. The implementation must:

1. **Render text in a hidden measurement container** with identical font styles and container width
2. **Walk the text character by character**, comparing `getBoundingClientRect()` of progressively longer substrings to detect when a new line begins (y-position changes)
3. **Group characters into line arrays**
4. **Re-render** the text as explicit `<span className="line">` elements, each containing a `<span className="line-inner">` with that line's text
5. **Apply GSAP animations** to the line and line-inner elements

This must run:
- On mount
- On window resize (debounced, to recalculate line breaks)
- After fonts load (use `document.fonts.ready`)

The `useTextSplit` hook encapsulates this logic and returns the split lines and a ref for the measurement container.

### Lenis + GSAP Integration

A single `useLenis` hook initializes the Lenis instance and wires it to GSAP:
- `lenis.on('scroll', ScrollTrigger.update)` — ScrollTrigger reads Lenis scroll position
- `gsap.ticker.add((time) => lenis.raf(time * 1000))` — Lenis runs on GSAP's ticker
- `gsap.ticker.lagSmoothing(0)` — Disable lag smoothing to prevent frame skip compensation

The Lenis instance is stored in a ref (not state) and exposed via a context or callback ref so Navigation can call `lenis.scrollTo()` for anchor links.

### Reduced Motion Handling

A `useReducedMotion` hook reads `prefers-reduced-motion: reduce`. When active:
- Hero video replaced with static poster image
- All GSAP animations are skipped (content shown immediately at final state)
- Lenis smooth scroll disabled (native scroll)
- CSS animations disabled

This is checked once at mount and passed down via context or prop drilling to components that need it.

---

## Other Key Decisions

### No shadcn/ui

The design is entirely bespoke — every element has custom styling, no standard UI patterns (forms, dialogs, dropdowns, tables) are present. Adding shadcn would introduce unused abstraction. All components are custom-built with Tailwind.

### Video Handling

The hero video is a 5-second seamless loop, target 3-5MB. Implementation:
- `<video autoPlay muted loop playsInline preload="auto" poster="[fallback-image]">`
- Single `<source>` with H.264 MP4 (broadest browser support)
- Static fallback image (sydney-skyline-static.jpg) as `poster` and for reduced-motion
- Video element positioned absolute, filling viewport, with `object-fit: cover`

### Asset Organization

```
public/
  videos/
    sydney-skyline-dusk.mp4
  images/
    studio-portrait.jpg
    abstract-finance-1.jpg
    abstract-finance-2.jpg
    abstract-finance-3.jpg
    sydney-skyline-static.jpg
```

### Mobile Navigation

Full-screen overlay (not a slide-from-side drawer). This better suits the premium aesthetic — a dramatic, immersive transition rather than a utilitarian panel. Overlay background: Deep Navy solid. Links centered vertically with staggered fade-in.
