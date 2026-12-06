import { useEffect, useRef, useState } from 'react';

/**
 * Single-shape, compositor-only desktop cursor tracker (>= 1024px & fine pointer).
 * - Preserves the native OS cursor so pointing is never delayed.
 * - Renders 1 simple circular shape that smoothly lerps position & scale on the GPU
 *   and morphs into a crisp halo ring when hovering buttons/links.
 * - Suspends its RAF loop automatically when idle (0% idle CPU, zero scroll hit-testing).
 */
export function CursorTracker() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkSupport = () => {
      const ok =
        typeof window !== 'undefined' &&
        window.innerWidth >= 1024 &&
        window.matchMedia('(pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setEnabled(ok);
    };

    checkSupport();
    window.addEventListener('resize', checkSupport, { passive: true });
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(pointer: fine)');
    motionMq.addEventListener('change', checkSupport);
    pointerMq.addEventListener('change', checkSupport);

    return () => {
      window.removeEventListener('resize', checkSupport);
      motionMq.removeEventListener('change', checkSupport);
      pointerMq.removeEventListener('change', checkSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const el = cursorRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    let targetScale = 0.34;
    let currentScale = 0.34;

    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let overIframe = false;
    let onLightSurface = false;
    let rafId = 0;

    let prevAppliedHover: boolean | null = null;
    let prevAppliedLight: boolean | null = null;
    let prevAppliedOpacity = '';

    const updateAppearance = () => {
      const nextOpacity = !visible || overIframe ? '0' : hoveringInteractive ? '0.95' : '0.82';
      if (nextOpacity !== prevAppliedOpacity) {
        el.style.opacity = nextOpacity;
        prevAppliedOpacity = nextOpacity;
      }

      if (hoveringInteractive !== prevAppliedHover || onLightSurface !== prevAppliedLight) {
        if (hoveringInteractive) {
          el.style.backgroundColor = onLightSurface
            ? 'rgba(208, 7, 15, 0.12)'
            : 'rgba(255, 213, 0, 0.14)';
          el.style.borderColor = onLightSurface
            ? 'rgba(208, 7, 15, 0.92)'
            : 'rgba(255, 213, 0, 0.95)';
        } else {
          el.style.backgroundColor = onLightSurface ? '#D0070F' : '#FFD500';
          el.style.borderColor = onLightSurface
            ? 'rgba(208, 7, 15, 0.25)'
            : 'rgba(255, 213, 0, 0.25)';
        }
        prevAppliedHover = hoveringInteractive;
        prevAppliedLight = onLightSurface;
      }
    };

    const tick = () => {
      rafId = 0;

      const baseScale = hoveringInteractive ? 1.28 : 0.34;
      targetScale = pressed ? baseScale * 0.82 : baseScale;

      currentX += (targetX - currentX) * 0.26;
      currentY += (targetY - currentY) * 0.26;
      currentScale += (targetScale - currentScale) * 0.24;

      updateAppearance();
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate3d(-50%, -50%, 0) scale3d(${currentScale}, ${currentScale}, 1)`;

      if (
        Math.abs(targetX - currentX) > 0.15 ||
        Math.abs(targetY - currentY) > 0.15 ||
        Math.abs(targetScale - currentScale) > 0.004
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        currentScale = targetScale;
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate3d(-50%, -50%, 0) scale3d(${currentScale}, ${currentScale}, 1)`;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const inspectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        hoveringInteractive = false;
        overIframe = false;
        onLightSurface = false;
        return;
      }
      overIframe = target.tagName === 'IFRAME' || Boolean(target.closest('iframe'));
      hoveringInteractive =
        !overIframe &&
        Boolean(
          target.closest('a, button, [role="button"], input, select, textarea, summary, label')
        );
      onLightSurface = Boolean(target.closest('#why-us, main.bg-\\[\\#FFF8EE\\]'));
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!visible) {
        currentX = e.clientX;
        currentY = e.clientY;
      }
      visible = true;
      targetX = e.clientX;
      targetY = e.clientY;
      inspectTarget(e.target);
      scheduleTick();
    };

    const handleMouseDown = (e: MouseEvent) => {
      pressed = true;
      inspectTarget(e.target);
      scheduleTick();
    };

    const handleMouseUp = () => {
      pressed = false;
      scheduleTick();
    };

    const handleMouseLeave = () => {
      visible = false;
      pressed = false;
      scheduleTick();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('blur', handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      data-cursor-tracker="desktop"
      className="hidden lg:block fixed inset-0 z-[75] pointer-events-none select-none overflow-hidden"
    >
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border-2 will-change-transform transition-[opacity,background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0) scale3d(0.34, 0.34, 1)' }}
      />
    </div>
  );
}
