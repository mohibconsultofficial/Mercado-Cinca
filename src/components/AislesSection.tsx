import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../data/content';
import { VideoPanel } from './VideoPanel';

export function AislesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const desktopParallaxRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const aisles = CONTENT.aisles.items;

  // Desktop-only scroll-driven sticky index & video parallax (zero scroll-jacking, zero per-pixel re-renders)
  useEffect(() => {
    const updateForViewport = () => {
      if (window.innerWidth < 1024) {
        setActiveIndex((prev) => (prev === 0 ? prev : 0));
        if (desktopParallaxRef.current) {
          desktopParallaxRef.current.style.transform = 'translate3d(0, 0px, 0)';
        }
        const mobileEl = mobileTrackRef.current;
        if (mobileEl) {
          const rect = mobileEl.getBoundingClientRect();
          const stickyEl = mobileEl.firstElementChild as HTMLElement | null;
          const stickyHeight = stickyEl?.offsetHeight || window.innerHeight;
          const scrollable = Math.max(mobileEl.offsetHeight - stickyHeight, 1);
          const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
          const ratio = scrolled / scrollable;
          const idx = Math.min(aisles.length - 1, Math.floor(ratio * aisles.length));
          setMobileActiveIndex((prev) => (prev === idx ? prev : idx));
        }
        return;
      }
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      const ratio = scrolled / scrollable;
      const idx = Math.min(aisles.length - 1, Math.floor(ratio * aisles.length));
      setActiveIndex((prev) => (prev === idx ? prev : idx));

      if (desktopParallaxRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        desktopParallaxRef.current.style.transform = `translate3d(0, ${(ratio - 0.5) * -32}px, 0)`;
      }
    };

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateForViewport();
        });
      }
    };

    updateForViewport();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
    window.addEventListener('resize', updateForViewport, { passive: true });
    window.visualViewport?.addEventListener('resize', updateForViewport, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onScroll);
      window.removeEventListener('resize', updateForViewport);
      window.visualViewport?.removeEventListener('resize', updateForViewport);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [aisles.length]);

  const current = aisles[activeIndex] ?? aisles[0];
  const mobileCurrent = aisles[mobileActiveIndex] ?? aisles[0];

  return (
    <section
      id="aisles"
      aria-label={CONTENT.aisles.eyebrow}
      className="relative bg-[#14305C] text-white"
    >
      {/* DESKTOP: Sticky full-width asymmetric stage crossfading between the 8 aisle videos */}
      <div ref={trackRef} className="hidden lg:block relative min-h-[360vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          {/* Subtle diamond motif background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 diamond-motif-light opacity-30 pointer-events-none"
          />

          {/* Edge-bleeding angled video panel on the right (1 active video playing at a time) */}
          <div
            ref={desktopParallaxRef}
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-[62vw] mask-angled-right overflow-hidden pointer-events-none will-change-transform"
            style={{ transform: 'translate3d(0, 0px, 0)' }}
          >
            {aisles.map((aisle, idx) => (
              <div
                key={aisle.id}
                className="absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: idx === activeIndex ? 1 : 0 }}
              >
                {/* [VIDEO SLOT: aisles-*] */}
                <VideoPanel
                  slot={aisle.video}
                  alt={aisle.alt}
                  active={idx === activeIndex}
                  mountVideo={Math.abs(idx - activeIndex) <= 1}
                  sizes="65vw"
                />
              </div>
            ))}

            {/* Light natural contrast fade (~25% overall, stronger only on the left text seam) */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(20, 48, 92, 0.96) 0%, rgba(20, 48, 92, 0.42) 32%, rgba(20, 48, 92, 0.22) 100%)',
              }}
            />
          </div>

          {/* Left-heavy Asymmetric Foreground Typography */}
          <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
            <div className="max-w-2xl">
              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-display text-2xl text-[#FFD500] tabular-nums">
                  {CONTENT.aisles.sectionIndex}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                  {CONTENT.aisles.eyebrow}
                </span>
                <span className="ml-auto font-display text-2xl text-white/75 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(aisles.length).padStart(2, '0')}
                </span>
              </div>

              <div className="overflow-hidden">
                <h2
                  key={current.id}
                  className="hero-line-reveal font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-white text-[clamp(4.5rem,8.8vw,7.75rem)]"
                >
                  {current.name}
                </h2>
              </div>

              <p className="mt-5 text-xl text-white/95 max-w-lg leading-relaxed">
                {current.description}
              </p>

              {/* Hairline typographic aisle progression list */}
              <div className="mt-12 pt-5 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.14em]">
                {aisles.map((aisle, idx) => (
                  <span
                    key={aisle.id}
                    className={`transition-opacity duration-300 ${
                      idx === activeIndex
                        ? 'text-[#FFD500] opacity-100'
                        : 'text-white opacity-40'
                    }`}
                  >
                    {aisle.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Sticky full-bleed stage crossfading between the 8 aisle videos on scroll */}
      <div ref={mobileTrackRef} className="lg:hidden relative min-h-[360vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between pt-20 pb-20">
          {/* Subtle diamond motif background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 diamond-motif-light opacity-25 pointer-events-none"
          />

          {/* Full-bleed background videos crossfading as user scrolls (1 active video playing at a time) */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {aisles.map((aisle, idx) => (
              <div
                key={`mobile-${aisle.id}`}
                className="absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ opacity: idx === mobileActiveIndex ? 1 : 0 }}
              >
                <VideoPanel
                  slot={aisle.video}
                  alt={aisle.alt}
                  active={idx === mobileActiveIndex}
                  mountVideo={Math.abs(idx - mobileActiveIndex) <= 1}
                  sizes="100vw"
                />
              </div>
            ))}

            {/* Vertical scrim keeping footage bright in top/middle while ensuring text legibility at bottom */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20, 48, 92, 0.58) 0%, rgba(20, 48, 92, 0.22) 38%, rgba(20, 48, 92, 0.72) 68%, rgba(20, 48, 92, 0.96) 100%)',
              }}
            />
          </div>

          {/* Top Section Header & Live Counter */}
          <div className="relative z-10 px-5 sm:px-8 pt-2">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-xl text-[#FFD500] tabular-nums">
                {CONTENT.aisles.sectionIndex}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                {CONTENT.aisles.eyebrow}
              </span>
              <span className="ml-auto font-display text-xl text-white/85 tabular-nums whitespace-nowrap shrink-0 drop-shadow-[0_1px_6px_rgba(12,28,56,0.75)]">
                {String(mobileActiveIndex + 1).padStart(2, '0')} /{' '}
                {String(aisles.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Bottom Asymmetric Foreground Typography & Aisle Progression */}
          <div className="relative z-10 px-5 sm:px-8 w-full">
            <div className="overflow-hidden">
              <h2
                key={`mobile-h2-${mobileCurrent.id}`}
                className="hero-line-reveal font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-white text-[clamp(3.25rem,14.5vw,5rem)]"
              >
                {mobileCurrent.name}
              </h2>
            </div>

            <p className="mt-3 text-base sm:text-lg text-white/95 max-w-md leading-relaxed">
              {mobileCurrent.description}
            </p>

            <div className="mt-6 pt-4 border-t border-white/25 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold uppercase tracking-[0.13em]">
              {aisles.map((aisle, idx) => (
                <span
                  key={`mobile-label-${aisle.id}`}
                  className={`transition-opacity duration-300 ${
                    idx === mobileActiveIndex
                      ? 'text-[#FFD500] opacity-100'
                      : 'text-white opacity-45'
                  }`}
                >
                  {aisle.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
