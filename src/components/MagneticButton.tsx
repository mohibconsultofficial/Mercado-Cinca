import { useRef, type AnchorHTMLAttributes, type ReactNode } from 'react';

interface MagneticButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

/**
 * Desktop mouse-only magnetic CTA wrapper (transform-only, disabled on touch & reduced-motion).
 */
export function MagneticButton({
  children,
  className = '',
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onMouseMove?.(e);
    if (typeof window === 'undefined') return;
    if (
      window.innerWidth < 1024 ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const x = Math.max(-7, Math.min(7, relX * 7));
    const y = Math.max(-5, Math.min(5, relY * 5));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onMouseLeave?.(e);
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <a
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: 'translate3d(0px, 0px, 0)',
      }}
      className={`transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
