import { STORE_CONFIG } from '../config/storeConfig';

export interface MadridTimeStatus {
  isOpen: boolean;
  madridMinutes: number;
  madridTimeLabel: string;
}

/**
 * Calculates live open/closed status and exact minute-of-day in Europe/Madrid.
 */
export function getMadridTimeStatus(now: Date = new Date()): MadridTimeStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: STORE_CONFIG.hours.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minutePart = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const hour = Number.parseInt(hourPart, 10) % 24;
  const minute = Number.parseInt(minutePart, 10);

  const isOpen =
    hour >= STORE_CONFIG.hours.openHour && hour < STORE_CONFIG.hours.closeHour;

  return {
    isOpen,
    madridMinutes: hour * 60 + minute,
    madridTimeLabel: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  };
}

export type TrackedAction = 'call' | 'directions' | 'whatsapp';

export function trackStoreAction(action: TrackedAction, placement: string): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
    dataLayer?: Array<Record<string, unknown>>;
  };

  if (typeof win.plausible === 'function') {
    win.plausible(`cta_${action}`, { props: { placement } });
  }
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: 'mercado_cinca_cta',
      action,
      placement,
    });
  }
}

export function shouldDisableHeavyHeroVideo(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType === 'slow-2g' || nav.connection?.effectiveType === '2g') {
    return true;
  }
  return false;
}
