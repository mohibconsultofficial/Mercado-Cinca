/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AislesSection } from './components/AislesSection';
import { CursorTracker } from './components/CursorTracker';
import {
  FinalCtaBand,
  Footer,
  MobileStickyBar,
  NotFoundView,
} from './components/FinalCtaAndFooter';
import { FindUsSection } from './components/FindUsSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroLoader } from './components/IntroLoader';
import { StatementAndMarquee } from './components/StatementAndMarquee';
import { WhyUsSection } from './components/WhyUsSection';
import { CONTENT } from './data/content';

export default function App() {
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname;
    return p !== '/' && p !== '/index.html';
  });

  // Single-trigger IntersectionObserver for fade-and-rise and line-mask reveals
  useEffect(() => {
    if (isNotFound) return;

    const elements = document.querySelectorAll<HTMLElement>(
      '.reveal-fade, .section-line-reveal'
    );
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleExitSubView = () => {
    setIsNotFound(false);
    window.history.replaceState(null, '', '/#top');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EE] text-[#1F1F24]">
      <IntroLoader />
      <CursorTracker />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#FFD500] focus:text-[#1F1F24] focus:font-bold focus:shadow-lg"
      >
        {CONTENT.skipToContent}
      </a>

      <Header
        isSubView={isNotFound}
        onExitSubView={handleExitSubView}
      />

      {isNotFound ? (
        <NotFoundView onGoHome={handleExitSubView} />
      ) : (
        <main id="main-content" className="flex-1">
          <Hero />
          <StatementAndMarquee />
          <AislesSection />
          <WhyUsSection />
          <FindUsSection />
          <FinalCtaBand />
        </main>
      )}

      <Footer />
      {!isNotFound && <MobileStickyBar />}
    </div>
  );
}
