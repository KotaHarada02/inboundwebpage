import type { MenuItem, TimeSlot } from '@/domain/types';

/**
 * Server-safe menu display helpers. Lives outside the 'use client' menu components
 * so Server Components (e.g. the guide landing pages) can import real values.
 */
export const TIME_SLOTS: Record<TimeSlot, { label: string; hours: string; note?: string }> = {
  Lunch: { label: 'Lunch', hours: '11:30–14:30' },
  Sunset: { label: 'Sunset', hours: '14:30–17:30' },
  Dinner: { label: 'Dinner', hours: '17:30–22:00' },
  Midnight: { label: 'Late Night', hours: '22:00–23:30', note: 'Wed–Sat' },
};

const yenFormatter = new Intl.NumberFormat('ja-JP');

export function formatYenAmount(value: number): string {
  return `¥${yenFormatter.format(value)}`;
}

/** "Lunch (11:30–14:30) & Dinner (17:30–22:00)" style label for when an item is served. */
export function formatAvailability(slots: MenuItem['availableAt']): string {
  if (!slots || slots.length === 0) return '';
  const parts = slots.map((s) => `${TIME_SLOTS[s].label} (${TIME_SLOTS[s].hours})`);
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} & ${parts[parts.length - 1]}`;
}
