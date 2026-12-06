import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { STORE_CONFIG, VIDEO_SLOTS } from '../config/storeConfig';
import { CONTENT } from '../data/content';
import { getMadridTimeStatus, trackStoreAction } from '../utils/storeUtils';
import { MagneticButton } from './MagneticButton';
import { VideoPanel } from './VideoPanel';

export function Hero() {
  const [timeStatus, setTimeStatus] = useState(() => getMadridTimeStatus());
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTimeStatus(getMadridTimeStatus());
    const timer = window.setInterval(() => {
      setTimeStatus(getMadridTimeStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const glow = glowRef.current;
    if (!glow) return;
    if (
      window.innerWidth < 1024 ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 210;
    const y = e.clientY - rect.top - 210;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    glow.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  // Fill percentage of the "Open 7 to 11" timeline (07:00 = 0%, 23:00 = 100%)
  const openStartMin = STORE_CONFIG.hours.openHour * 60;
  const openEndMin = STORE_CONFIG.hours.closeHour * 60;
  const openDuration = openEndMin - openStartMin;
  const openFillPct = timeStatus.isOpen
    ? Math.max(0, Math.min(100, ((timeStatus.madridMinutes - openStartMin) / openDuration) * 100))
    : timeStatus.madridMinutes >= openEndMin
    ? 100
    : 0;

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#1F1F24] text-white edge-slant-bottom"
    >
      {/* [HERO VIDEO: hero-montage.mp4 + hero-montage-mobile.mp4 + poster] */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <VideoPanel
          slot={VIDEO_SLOTS.hero}
          alt={CONTENT.hero.posterAlt}
          eager
          sizes="100vw"
          posterClassName="hero-ken-burns"
        />

        {/* Light, natural contrast scrim (~25-30% over footage, localized deeper gradient behind text) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(12deg, rgba(18, 16, 20, 0.84) 0%, rgba(110, 6, 12, 0.56) 38%, rgba(20, 18, 22, 0.24) 100%)',
          }}
        />
        <div className="absolute inset-0 film-grain opacity-[0.035]" />

        {/* Subtle desktop cursor-follow radial glow (transform-only) */}
        <div
          ref={glowRef}
          className="hidden lg:block absolute top-0 left-0 w-[420px] h-[420px] rounded-full transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 213, 0, 0.16) 0%, rgba(255, 213, 0, 0) 68%)',
            transform: 'translate3d(-500px, -500px, 0)',
            opacity: 0,
          }}
        />
      </div>

      {/* Foreground Asymmetric Composition */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          className="hero-fade-rise flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white/90 mb-4"
          style={{ animationDelay: '60ms' }}
        >
          <span className="text-[#FFD500]">{CONTENT.hero.locationLine}</span>
          {STORE_CONFIG.newlyOpened && (
            <>
              <span aria-hidden="true" className="text-white/40">/</span>
              <span>{CONTENT.hero.newlyOpenedTag}</span>
            </>
          )}
        </div>

        {/* Monumental Condensed Headline (96px - 140px desktop) */}
        <h1 className="font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.86] text-white max-w-5xl">
          <span className="block overflow-hidden">
            <span
              className="block hero-line-reveal text-[clamp(3.75rem,9.8vw,8.75rem)]"
              style={{ animationDelay: '130ms' }}
            >
              {CONTENT.hero.headlineLines[0]}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className="block hero-line-reveal text-[clamp(3.75rem,9.8vw,8.75rem)]"
              style={{ animationDelay: '240ms' }}
            >
              {(() => {
                const line2 = CONTENT.hero.headlineLines[1];
                const hw = CONTENT.hero.highlightWord;
                const idx = line2.indexOf(hw);
                if (idx === -1) return line2;
                return (
                  <>
                    {line2.slice(0, idx)}
                    <span className="text-[#FFD500]">{hw}</span>
                    {line2.slice(idx + hw.length)}
                  </>
                );
              })()}
            </span>
          </span>
        </h1>

        {/* Asymmetric Subline + Pill CTAs + Open 7 to 11 Horizontal Timeline */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div
            className="lg:col-span-7 hero-fade-rise"
            style={{ animationDelay: '340ms' }}
          >
            <p className="text-base sm:text-lg text-white/95 max-w-xl leading-relaxed">
              {CONTENT.hero.subline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                href={STORE_CONFIG.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackStoreAction('directions', 'hero')}
                className="btn-pill group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-[0.06em] text-lg hover:bg-[#ffe142] min-h-[52px]"
              >
                <span>{CONTENT.hero.ctaDirections}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href={STORE_CONFIG.phoneHref}
                onClick={() => trackStoreAction('call', 'hero')}
                className="btn-pill group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/75 text-white font-display uppercase tracking-[0.06em] text-lg hover:bg-white hover:text-[#D0070F] min-h-[52px]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTENT.hero.ctaCall}</span>
              </a>
            </div>
          </div>

          {/* Sleek Unboxed Horizontal "Open 7 to 11" Timeline Bar */}
          <div
            className="lg:col-span-5 hero-fade-rise pt-4 border-t border-white/25"
            style={{ animationDelay: '440ms' }}
            role="status"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    timeStatus.isOpen
                      ? 'bg-[#4CAF50] status-dot-breathe'
                      : 'bg-[#ff5252]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-sm font-bold text-white">
                  {timeStatus.isOpen
                    ? CONTENT.hero.openNow
                    : CONTENT.hero.closedNow}
                </span>
              </div>
              <span className="text-xs font-bold text-[#FFD500] tabular-nums tracking-[0.12em]">
                {timeStatus.madridTimeLabel} CET
              </span>
            </div>

            {/* Horizontal 07:00 – 23:00 timeline filling smoothly via scaleX transform */}
            <div className="mt-3.5">
              <div className="relative h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full w-full bg-[#FFD500] origin-left will-change-transform"
                  style={{ transform: `scaleX(${openFillPct / 100})` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-white/75 tabular-nums">
                <span>08:00</span>
                <span className="text-white">{CONTENT.hero.timelineWindow}</span>
                <span>22:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
