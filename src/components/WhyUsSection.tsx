import { useEffect, useRef } from 'react';
import { VIDEO_SLOTS } from '../config/storeConfig';
import { CONTENT } from '../data/content';
import { VideoPanel } from './VideoPanel';

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxPanelRef = useRef<HTMLDivElement | null>(null);

  // Subtle desktop-only video panel parallax (transform-only, zero React re-renders)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 1024) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      const panel = parallaxPanelRef.current;
      if (!el || !panel) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const offset = Math.max(-28, Math.min(28, (rect.top / vh) * 26));
      panel.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const renderHighlighted = (headline: string, highlight: string) => {
    const idx = headline.indexOf(highlight);
    if (idx === -1) return headline;
    return (
      <>
        {headline.slice(0, idx)}
        <span className="text-[#D0070F]">{highlight}</span>
        {headline.slice(idx + highlight.length)}
      </>
    );
  };

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative bg-[#FFF8EE] diamond-motif-navy text-[#14305C] py-24 sm:py-32 cv-auto overflow-hidden"
    >
      {/* Left edge-bleeding angled background video panel on desktop ([VIDEO SLOT: why-us]) */}
      <div
        ref={parallaxPanelRef}
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-12 bottom-12 w-[42vw] mask-angled-left overflow-hidden pointer-events-none will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0)' }}
      >
        <VideoPanel
          slot={VIDEO_SLOTS.whyUs}
          alt={CONTENT.whyUs.videoAlt}
          sizes="45vw"
        />
        {/* Soft fade only on right seam into Cream */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,48,92,0.18) 0%, rgba(255,248,238,0.35) 68%, #FFF8EE 100%)',
          }}
        />
      </div>

      {/* Right-heavy Asymmetric Editorial Typography (no cards, no boxes, no icons) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:ml-auto lg:w-[62%]">
          <div className="reveal-fade flex items-baseline gap-4">
            <span className="font-display text-2xl text-[#D0070F] tabular-nums">
              {CONTENT.whyUs.sectionIndex}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#14305C]/80">
              {CONTENT.whyUs.eyebrow}
            </span>
          </div>

          <div className="mt-8 divide-y divide-[#14305C]/15 border-y border-[#14305C]/15">
            {CONTENT.whyUs.statements.map((item) => (
              <div key={item.index} className="reveal-fade py-7 sm:py-9">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-display text-lg sm:text-xl text-[#D0070F] tabular-nums shrink-0">
                    {item.index}
                  </span>
                  <div>
                    <div className="overflow-hidden">
                      <h2 className="section-line-reveal font-display font-extrabold uppercase text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.92] tracking-[-0.015em] text-[#14305C]">
                        {renderHighlighted(item.headline, item.highlight)}
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
