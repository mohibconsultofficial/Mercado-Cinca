import { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../data/content';

export function StatementAndMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const diamondRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const [stripVisible, setStripVisible] = useState(false);

  const words = CONTENT.statement.words;

  // Desktop-only scroll-linked word reveal, diagonal wipe & diamond parallax (zero React re-renders)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (reduced || !isDesktop) {
      if (sectionRef.current) sectionRef.current.style.transform = 'translate3d(0, 0px, 0)';
      if (diamondRef.current) diamondRef.current.style.transform = 'translate3d(0, 0px, 0)';
      wordRefs.current.forEach((span) => {
        if (span) span.style.opacity = '1';
      });
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      const raw = (vh * 0.85 - rect.top) / (vh * 0.62);
      const revealProgress = Math.max(0.08, Math.min(1, raw));
      const shift = Math.max(-28, Math.min(28, (rect.top / vh) * -28));
      const wipe = Math.max(-24, Math.min(24, (rect.top / vh) * 24));

      el.style.transform = `translate3d(0, ${wipe}px, 0)`;
      if (diamondRef.current) {
        diamondRef.current.style.transform = `translate3d(0, ${shift}px, 0)`;
      }
      for (let i = 0; i < words.length; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const threshold = (i + 1) / words.length;
        span.style.opacity = revealProgress >= threshold * 0.92 ? '1' : '0.2';
      }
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
  }, [words.length]);

  // Pause marquee and outline drift when off-screen
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStripVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 01 · Statement Section on Brand Red with scroll-linked diagonal wipe */}
      <section
        ref={sectionRef}
        className="relative bg-[#D0070F] text-white py-28 sm:py-36 lg:py-44 overflow-hidden edge-slant-bottom -mt-14 pt-36 sm:pt-44 will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0)' }}
      >
        {/* Oversized diamond pattern layer with desktop-only parallax */}
        <div
          ref={diamondRef}
          aria-hidden="true"
          className="absolute -inset-16 diamond-motif-light opacity-85 pointer-events-none will-change-transform"
          style={{ transform: 'translate3d(0, 0px, 0)' }}
        />

        {/* Oversized cropped diamond geometric frame */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute -right-40 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rotate-45 border-[2px] border-white/20 pointer-events-none"
        />

        {/* Giant stroke-only outline text drifting slowly behind content (desktop only) */}
        <div
          aria-hidden="true"
          className="hidden lg:flex absolute bottom-6 inset-x-0 overflow-hidden pointer-events-none select-none"
        >
          <div
            className={`flex w-max outline-drift-track ${
              stripVisible ? '' : 'outline-drift-paused'
            }`}
          >
            {[0, 1].map((i) => (
              <span
                key={i}
                className="font-display font-extrabold uppercase text-[140px] leading-none whitespace-nowrap outline-display-light pr-10"
              >
                {CONTENT.outlineBanner}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl">
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-display text-2xl text-[#FFD500] tabular-nums">
                {CONTENT.statement.sectionIndex}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                {CONTENT.statement.sectionLabel}
              </span>
            </div>

            <p className="font-display uppercase font-extrabold text-[clamp(2.5rem,5.8vw,5.25rem)] leading-[0.94] tracking-[-0.015em] text-balance">
              {words.map((word, idx) => {
                const isHighlight = CONTENT.statement.highlightWords.has(word);

                return (
                  <span
                    key={`${word}-${idx}`}
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className={`inline-block mr-[0.25em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHighlight ? 'text-[#FFD500]' : 'text-white'
                    }`}
                    style={{ opacity: 1 }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Slow Condensed Marquee Strip (transform-only, pauses when off-screen) */}
      <div
        ref={marqueeRef}
        className="bg-[#14305C] text-white py-4 overflow-hidden border-y border-white/15 select-none"
        aria-hidden="true"
      >
        <div
          className={`flex w-max items-center marquee-track ${
            stripVisible ? '' : 'marquee-paused'
          }`}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {CONTENT.marqueeItems.map((label, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center font-display font-extrabold uppercase tracking-[0.07em] text-lg sm:text-xl whitespace-nowrap"
                >
                  <span className={idx === 0 ? 'text-[#FFD500]' : 'text-white/95'}>
                    {label}
                  </span>
                  <span className="mx-5 text-[#FFD500]/60">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
