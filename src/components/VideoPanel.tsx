import { useEffect, useRef, useState } from 'react';
import type { VideoSlotAsset } from '../config/storeConfig';
import { shouldDisableHeavyHeroVideo } from '../utils/storeUtils';

interface VideoPanelProps {
  slot: VideoSlotAsset;
  alt: string;
  eager?: boolean;
  /** Allows sticky crossfade sections to keep only 1 clip playing at a time */
  active?: boolean;
  /** Allows mobile sticky stages to cap active video decoders in memory */
  mountVideo?: boolean;
  sizes?: string;
  className?: string;
  posterClassName?: string;
}

/**
 * High-performance background video slot.
 * - Always displays WebP poster immediately (zero CLS).
 * - Lazy-loads non-hero clips only when ~1 screen away from viewport.
 * - Plays ONLY when visible in viewport AND `active` is true.
 * - Skips video entirely on Save-Data, slow connections, or prefers-reduced-motion.
 */
export function VideoPanel({
  slot,
  alt,
  eager = false,
  active = true,
  mountVideo = true,
  sizes = '100vw',
  className = '',
  posterClassName = '',
}: VideoPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [allowVideo, setAllowVideo] = useState(() =>
    typeof window !== 'undefined' ? !shouldDisableHeavyHeroVideo() : false
  );
  const [shouldLoadSrc, setShouldLoadSrc] = useState(eager);
  const [inView, setInView] = useState(eager);
  const [videoReady, setVideoReady] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const syncViewport = () => {
      setIsMobile(window.innerWidth < 768);
      setAllowVideo(!shouldDisableHeavyHeroVideo());
    };
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  const videoSrc = isMobile ? slot.mobileMp4 : slot.desktopMp4;

  // Reset ready flag if video source changes (e.g. mobile <-> desktop resize)
  useEffect(() => {
    setVideoReady(false);
  }, [videoSrc, mountVideo]);

  // Lazy-mount source when ~1 screen away, and pause whenever outside viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !allowVideo) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadSrc(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );
    if (!eager) {
      loadObserver.observe(el);
    }

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    playObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [allowVideo, eager]);

  // Enforce strict muted/inline flags and play/pause state
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !allowVideo || !shouldLoadSrc || !mountVideo) return;

    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');

    if (v.readyState >= 2) {
      setVideoReady(true);
    }

    let unlockEventsAttached = false;
    const unlockPlayback = () => {
      v.defaultMuted = true;
      v.muted = true;
      v.playsInline = true;
      v.play().catch(() => {});
    };

    const detachUnlock = () => {
      if (!unlockEventsAttached) return;
      unlockEventsAttached = false;
      window.removeEventListener('touchstart', unlockPlayback);
      window.removeEventListener('pointerdown', unlockPlayback);
      window.removeEventListener('click', unlockPlayback);
    };

    if (inView && active) {
      if (v.networkState === HTMLMediaElement.NETWORK_EMPTY) {
        v.load();
      }
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          unlockEventsAttached = true;
          window.addEventListener('touchstart', unlockPlayback, { once: true, passive: true });
          window.addEventListener('pointerdown', unlockPlayback, { once: true, passive: true });
          window.addEventListener('click', unlockPlayback, { once: true, passive: true });
        });
      }
    } else {
      v.pause();
    }

    return () => {
      detachUnlock();
    };
  }, [allowVideo, shouldLoadSrc, mountVideo, inView, active, videoSrc]);

  const handleMediaReady = () => {
    setVideoReady(true);
    const v = videoRef.current;
    if (v && allowVideo && shouldLoadSrc && mountVideo && inView && active && v.paused) {
      v.defaultMuted = true;
      v.muted = true;
      v.playsInline = true;
      v.play().catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      data-video-slot={slot.slotName}
      className={`relative w-full h-full overflow-hidden pointer-events-none select-none ${className}`}
    >
      {/* Optimized WebP poster always present underneath */}
      <picture className="block w-full h-full">
        <source
          type="image/webp"
          srcSet={`${slot.poster720} 720w, ${slot.poster1280} 1280w`}
          sizes={sizes}
        />
        <img
          src={slot.poster1280}
          alt={alt}
          width={slot.width}
          height={slot.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          fetchPriority={eager ? 'high' : 'auto'}
          draggable={false}
          className={`w-full h-full object-cover ${posterClassName}`}
        />
      </picture>

      {/* Video fades in over poster once buffered */}
      {allowVideo && shouldLoadSrc && mountVideo && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay={eager || (inView && active)}
          muted
          loop
          playsInline
          preload={eager || active ? 'auto' : 'metadata'}
          poster={slot.poster1280}
          aria-hidden="true"
          onLoadedData={handleMediaReady}
          onCanPlay={handleMediaReady}
          onPlaying={() => setVideoReady(true)}
        />
      )}
    </div>
  );
}
