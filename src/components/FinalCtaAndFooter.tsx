import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CONTENT } from '../data/content';
import { trackStoreAction } from '../utils/storeUtils';
import { MagneticButton } from './MagneticButton';

export function FinalCtaBand() {
  const parts = CONTENT.finalCta.headline.split(CONTENT.finalCta.highlightWord);

  return (
    <section className="relative bg-[#D0070F] text-white py-28 sm:py-36 cv-auto overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 diamond-motif-light opacity-75 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute -left-36 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rotate-45 border-[2px] border-white/20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 film-grain opacity-[0.035] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-fade max-w-4xl lg:ml-auto lg:text-right">
          <div className="flex items-baseline gap-4 lg:justify-end mb-4">
            <span className="font-display text-2xl text-[#FFD500] tabular-nums">
              {CONTENT.finalCta.sectionIndex}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/85">
              {CONTENT.finalCta.eyebrow}
            </span>
          </div>

          <div className="overflow-hidden">
            <h2 className="section-line-reveal font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.88] text-[clamp(3.2rem,7.8vw,6.75rem)] text-white">
              {parts[0]}
              <span className="text-[#FFD500]">{CONTENT.finalCta.highlightWord}</span>
              {parts[1] ?? ''}
            </h2>
          </div>

          <p className="mt-5 text-lg sm:text-xl text-white/90 max-w-xl lg:ml-auto">
            {CONTENT.finalCta.subline}
          </p>

          <div className="mt-8 flex flex-wrap items-center lg:justify-end gap-3.5">
            <MagneticButton
              href={STORE_CONFIG.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreAction('directions', 'final_cta')}
              className="btn-pill group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-[0.06em] text-lg hover:bg-[#ffe142] min-h-[52px]"
            >
              <span>{CONTENT.finalCta.btnDirections}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticButton>

            <a
              href={STORE_CONFIG.phoneHref}
              onClick={() => trackStoreAction('call', 'final_cta')}
              className="btn-pill inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/80 text-white font-display uppercase tracking-[0.06em] text-lg hover:bg-white hover:text-[#D0070F] min-h-[52px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{CONTENT.finalCta.btnCall}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1F1F24] text-white pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-10 border-b border-white/15">
          {/* Transparent Logo directly on Charcoal background */}
          <div className="max-w-sm">
            <a href="#top" aria-label="Mercado Cinca" className="inline-block">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${STORE_CONFIG.logo.webp420} 420w, ${STORE_CONFIG.logo.webp840} 840w`}
                  sizes="170px"
                />
                <img
                  src={STORE_CONFIG.logo.fallbackSrc}
                  alt="Mercado Cinca"
                  width={STORE_CONFIG.logo.width}
                  height={STORE_CONFIG.logo.height}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </picture>
            </a>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              {CONTENT.footer.tagline}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 lg:gap-16 text-sm">
            <div className="space-y-2 text-white/85">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD500]">
                {CONTENT.footer.addressLabel} & {CONTENT.footer.phoneLabel}
              </p>
              <p className="font-bold text-white">{STORE_CONFIG.address.full}</p>
              <p className="tabular-nums">
                <a
                  href={STORE_CONFIG.phoneHref}
                  onClick={() => trackStoreAction('call', 'footer')}
                  className="hover:text-[#FFD500] transition-colors font-bold"
                >
                  {STORE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="text-white/70">
                {CONTENT.footer.emailLabel}:{' '}
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="hover:text-[#FFD500] transition-colors"
                >
                  {STORE_CONFIG.email}
                </a>
              </p>
              <p className="pt-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FFD500]">
                {CONTENT.footer.hoursLabel}
              </p>
              <p className="tabular-nums text-white/85">{CONTENT.footer.hoursValue}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {STORE_CONFIG.copyrightYear} {STORE_CONFIG.name}. {CONTENT.footer.rights}
          </p>
          <p className="text-sm text-white/85">
            Creado por{' '}
            <a
              href="https://propello.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FFD500] underline underline-offset-4 hover:text-white transition-colors"
            >
              www.propello.online
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setVisible(window.scrollY > window.innerHeight * 0.7);
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1F1F24]/96 border-t border-white/15 px-2.5 py-2"
      role="region"
      aria-label="Acciones rápidas"
    >
      <div className="flex items-center gap-2">
        <a
          href={STORE_CONFIG.phoneHref}
          onClick={() => trackStoreAction('call', 'mobile_sticky_bar')}
          className="btn-pill flex-1 inline-flex items-center justify-center gap-1.5 bg-white text-[#1F1F24] font-display uppercase tracking-wide text-sm min-h-[48px] px-2"
        >
          <Phone className="w-4 h-4 text-[#D0070F] shrink-0" aria-hidden="true" />
          <span>{CONTENT.mobileBar.call}</span>
        </a>

        <a
          href={STORE_CONFIG.googleMapsShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackStoreAction('directions', 'mobile_sticky_bar')}
          className="btn-pill flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-wide text-sm min-h-[48px] px-2"
        >
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{CONTENT.mobileBar.directions}</span>
        </a>

        <a
          href={STORE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackStoreAction('whatsapp', 'mobile_sticky_bar')}
          className="btn-pill flex-1 inline-flex items-center justify-center gap-1.5 bg-[#1B7A32] text-white font-display uppercase tracking-wide text-sm min-h-[48px] px-2"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{CONTENT.mobileBar.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}

interface NotFoundViewProps {
  onGoHome: () => void;
}

export function NotFoundView({ onGoHome }: NotFoundViewProps) {
  return (
    <main
      id="main-content"
      className="min-h-[82vh] bg-[#D0070F] diamond-motif-light text-white flex items-center pt-24 pb-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <p className="font-display text-3xl text-[#FFD500] tabular-nums">
          {CONTENT.notFound.code}
        </p>
        <h1 className="mt-2 font-display font-extrabold uppercase text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.88] text-white">
          {CONTENT.notFound.title}
        </h1>
        <p className="mt-5 text-lg text-white/90 max-w-xl">
          {CONTENT.notFound.message}
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={onGoHome}
            className="btn-pill group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-[0.06em] text-lg cursor-pointer min-h-[52px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{CONTENT.notFound.backCta}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
