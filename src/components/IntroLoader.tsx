import { useEffect, useState } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';
import { shouldDisableHeavyHeroVideo } from '../utils/storeUtils';

/**
 * Sub-1-second brand intro fading the transparent logo on brand red.
 * Automatically skipped on repeat visits, slow connections, Save-Data, and reduced-motion.
 */
export function IntroLoader() {
  const [phase, setPhase] = useState<'show' | 'fading' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.sessionStorage.getItem('mc_intro_seen') === '1') return 'done';
    if (shouldDisableHeavyHeroVideo()) return 'done';
    return 'show';
  });

  useEffect(() => {
    if (phase === 'done') return;

    window.sessionStorage.setItem('mc_intro_seen', '1');
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 480);
    const doneTimer = window.setTimeout(() => setPhase('done'), 900);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[90] bg-[#D0070F] diamond-motif-light flex items-center justify-center pointer-events-none transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <picture>
        <source
          type="image/webp"
          srcSet={`${STORE_CONFIG.logo.webp420} 420w, ${STORE_CONFIG.logo.webp840} 840w`}
          sizes="240px"
        />
        <img
          src={STORE_CONFIG.logo.fallbackSrc}
          alt=""
          width={STORE_CONFIG.logo.width}
          height={STORE_CONFIG.logo.height}
          className="h-16 sm:h-20 w-auto object-contain hero-fade-rise"
        />
      </picture>
    </div>
  );
}
