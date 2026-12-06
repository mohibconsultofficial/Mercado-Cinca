import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { CONTENT } from '../data/content';
import { trackStoreAction } from '../utils/storeUtils';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  isSubView: boolean;
  onExitSubView: () => void;
}

export function Header({ isSubView, onExitSubView }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const measure = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const isNowScrolled = y > 40;
      setScrolled((prev) => (prev === isNowScrolled ? prev : isNowScrolled));
      if (progressBarRef.current) {
        const p = Math.min(1, Math.max(0, y / maxScroll));
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measure();
      update();
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const solidHeader = scrolled || isSubView || mobileMenuOpen;

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (isSubView) {
      onExitSubView();
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#D0070F] shadow-[0_8px_28px_rgba(20,48,92,0.22)]'
          : 'bg-[#1F1F24]/50 border-b border-white/10'
      }`}
    >
      {/* Thin scroll-progress line (scaleX transform only) */}
      <div aria-hidden="true" className="h-[3px] w-full bg-black/20 overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[#FFD500] origin-left will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-6">
        {/* Transparent PNG Logo on dark/brand-red header surface */}
        <a
          href="#top"
          onClick={() => handleNavClick('#top')}
          aria-label="Mercado Cinca Inicio"
          className="shrink-0 inline-flex items-center py-1"
        >
          <picture>
            <source
              type="image/webp"
              srcSet={`${STORE_CONFIG.logo.webp420} 420w, ${STORE_CONFIG.logo.webp840} 840w`}
              sizes="150px"
            />
            <img
              src={STORE_CONFIG.logo.fallbackSrc}
              alt="Mercado Cinca"
              width={STORE_CONFIG.logo.width}
              height={STORE_CONFIG.logo.height}
              className="h-8 md:h-10 w-auto object-contain"
            />
          </picture>
        </a>

        {/* 3 Single-line Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-[14px] font-bold uppercase tracking-[0.12em] text-white"
        >
          {CONTENT.header.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#FFD500] hover:text-[#FFD500] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Crafted Pill Yellow CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <MagneticButton
            href={STORE_CONFIG.googleMapsShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackStoreAction('directions', 'header')}
            className="btn-pill group hidden md:inline-flex items-center gap-2 px-5 py-2 bg-[#FFD500] text-[#1F1F24] font-display uppercase tracking-[0.06em] text-base hover:bg-[#ffe142] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span>{CONTENT.header.ctaDirections}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? CONTENT.header.closeMenu
                : CONTENT.header.openMenu
            }
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slim Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#D0070F] border-t border-white/15 px-4 pb-5 pt-2">
          <nav aria-label="Navegación móvil" className="flex flex-col">
            {CONTENT.header.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="py-3 text-white font-display uppercase text-2xl tracking-wide border-b border-white/10 last:border-b-0 min-h-[48px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
