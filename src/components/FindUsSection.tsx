import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG, VIDEO_SLOTS } from '../config/storeConfig';
import { CONTENT } from '../data/content';
import { trackStoreAction } from '../utils/storeUtils';
import { MagneticButton } from './MagneticButton';
import { VideoPanel } from './VideoPanel';

export function FindUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    preloadObserver.observe(el);

    const enterObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          enterObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    enterObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      enterObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="find-us"
      ref={sectionRef}
      className="relative bg-[#14305C] text-white py-24 sm:py-32 cv-auto overflow-hidden edge-slant-both"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 diamond-motif-light opacity-35 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 film-grain opacity-[0.03] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="reveal-fade flex items-baseline gap-4">
              <span className="font-display text-2xl text-[#FFD500] tabular-nums">
                {CONTENT.findUs.sectionIndex}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
                {CONTENT.findUs.eyebrow}
              </span>
            </div>
            <div className="overflow-hidden mt-2">
              <h2 className="reveal-fade section-line-reveal font-display font-extrabold uppercase text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[0.9] tracking-[-0.02em] text-white">
                {CONTENT.findUs.heading}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={STORE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreAction('whatsapp', 'find_us')}
              className="btn-pill inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1B7A32] text-white font-display uppercase tracking-[0.06em] text-base hover:bg-[#166529] min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTENT.findUs.btnWhatsapp}</span>
            </a>

            <a
              href={STORE_CONFIG.phoneHref}
              onClick={() => trackStoreAction('call', 'find_us')}
              className="btn-pill inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/40 text-white font-display uppercase tracking-[0.06em] text-base hover:bg-white hover:text-[#14305C] min-h-[48px] tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTENT.findUs.btnCall}</span>
            </a>
          </div>
        </div>

        {/* Map Frame (explicitly permitted container) with SVG Route Line & Pin Moment */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0e2242] shadow-[0_24px_60px_rgba(0,0,0,0.34)] border border-white/15">
          <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full">
            {shouldLoadMap ? (
              <iframe
                title={CONTENT.findUs.mapTitle}
                src={STORE_CONFIG.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/70 text-sm">
                {STORE_CONFIG.address.full}
              </div>
            )}

            {/* Dotted SVG route line drawing itself from left edge to the pin (drawn once) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 180"
              fill="none"
              className="hidden sm:block pointer-events-none absolute bottom-12 left-0 w-[300px] md:w-[420px] h-[110px] z-10"
            >
              <path
                d="M 0 28 C 90 28, 120 120, 215 112"
                stroke="#D0070F"
                strokeWidth="4"
                strokeLinecap="round"
                className={hasEntered ? 'route-draw-once' : 'opacity-0'}
              />
            </svg>

            {/* Branded Pin Overlay anchored on map */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-20 flex flex-col sm:flex-row sm:items-center gap-4 bg-[#1F1F24]/95 text-white px-5 py-4 rounded-3xl border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-full bg-[#D0070F] text-[#FFD500] flex items-center justify-center shrink-0 ${
                    hasEntered ? 'pin-drop-once' : 'opacity-0'
                  }`}
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-extrabold uppercase text-2xl leading-none text-white">
                    {CONTENT.findUs.pinCardTitle}
                  </p>
                  <p className="mt-1 text-sm text-white/80">
                    {CONTENT.findUs.pinCardAddress}
                  </p>
                </div>
              </div>

              <MagneticButton
                href={STORE_CONFIG.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackStoreAction('directions', 'map_overlay')}
                className={`btn-pill group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-[0.06em] text-base hover:bg-[#ffe142] min-h-[46px] whitespace-nowrap shrink-0 ${
                  hasEntered ? 'cta-single-pulse' : ''
                }`}
              >
                <span>{CONTENT.findUs.btnDirections}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Hairline Typographic Details List (NO boxed cards) */}
        <dl className="mt-10 divide-y divide-white/15 border-y border-white/15">
          <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD500]">
              {CONTENT.findUs.addressLabel}
            </dt>
            <dd className="text-base sm:text-lg font-bold text-white">
              {STORE_CONFIG.address.full}
            </dd>
          </div>

          <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD500]">
              {CONTENT.findUs.hoursLabel}
            </dt>
            <dd className="text-base sm:text-lg font-bold text-white tabular-nums">
              {CONTENT.findUs.hoursValue}
            </dd>
          </div>

          <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD500]">
              {CONTENT.findUs.phoneLabel}
            </dt>
            <dd className="text-base sm:text-lg font-bold tabular-nums">
              <a
                href={STORE_CONFIG.phoneHref}
                onClick={() => trackStoreAction('call', 'find_us_details')}
                className="text-white hover:text-[#FFD500] transition-colors"
              >
                {STORE_CONFIG.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>

        {/* Full-bleed Edge-angled Storefront Video Strip: [VIDEO SLOT: find-us-storefront] */}
        <div className="reveal-fade relative mt-14 min-h-[240px] sm:min-h-[280px] flex items-center overflow-hidden border-y border-white/15">
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-full sm:w-[70%] mask-angled-right pointer-events-none"
          >
            <VideoPanel
              slot={VIDEO_SLOTS.findUsStorefront}
              alt={CONTENT.findUs.storefrontAlt}
              sizes="(min-width: 640px) 70vw, 100vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(20,48,92,0.96) 0%, rgba(20,48,92,0.45) 40%, rgba(20,48,92,0.18) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 py-10 max-w-xl">
            <h3 className="font-display font-extrabold uppercase text-4xl sm:text-6xl leading-[0.92] text-white">
              {CONTENT.findUs.signCallout}
            </h3>
            <p className="mt-3 text-base sm:text-lg text-[#FFD500] font-bold">
              {CONTENT.findUs.signSubline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
