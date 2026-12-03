'use client';

import { motion } from 'framer-motion';
import type { TimeSlot } from '@/domain/types';

export const TIME_SLOTS: Record<TimeSlot, { label: string; hours: string; note?: string }> = {
  Lunch: { label: 'Lunch', hours: '11:30–14:30' },
  Sunset: { label: 'Sunset', hours: '14:30–17:30' },
  Dinner: { label: 'Dinner', hours: '17:30–22:00' },
  Midnight: { label: 'Late Night', hours: '22:00–23:30', note: 'Wed–Sat' },
};

/** 今まさに営業中の時間帯（営業時間外なら null） */
export function getOpenTimeSlot(now: Date = new Date()): TimeSlot | null {
  const day = now.getDay();
  const t = now.getHours() * 60 + now.getMinutes();
  if (day === 1 || day === 2) return null; // 月・火 定休
  if (t >= 690 && t < 870) return 'Lunch';
  if (t >= 870 && t < 1050) return 'Sunset';
  if (t >= 1050 && t < 1320) return 'Dinner';
  if ([3, 4, 5, 6].includes(day) && t >= 1320 && t < 1410) return 'Midnight';
  return null;
}

export interface MenuFilterBarProps {
  activeTime: TimeSlot;
  onSelectTime: (slot: TimeSlot) => void;
  openSlot: TimeSlot | null;
  sections: { id: string; label: string }[];
  activeSection: string | null;
  onSelectSection: (id: string) => void;
}

export function MenuFilterBar({
  activeTime,
  onSelectTime,
  openSlot,
  sections,
  activeSection,
  onSelectSection,
}: MenuFilterBarProps) {
  return (
    <>
      {/* 時間帯の切り替え：横スクロールさせず、4 つを 1 行に並べる */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <p className="mb-2 text-center text-[11px] tracking-[0.25em] uppercase text-muted">
          Menu changes by time of day
        </p>
        <div
          role="tablist"
          aria-label="Service time"
          className="grid grid-cols-4 gap-1 p-1 rounded-md bg-kasshoku-deep shadow-[0_4px_20px_-8px_rgba(31,26,20,0.5)]"
        >
          {(Object.keys(TIME_SLOTS) as TimeSlot[]).map((slot) => {
            const active = slot === activeTime;
            const info = TIME_SLOTS[slot];
            return (
              <button
                key={slot}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectTime(slot)}
                className={`relative flex flex-col items-center justify-center rounded-sm px-1 py-2 transition-colors duration-300 ${
                  active
                    ? 'bg-shibu-aka text-washi shadow-[0_4px_12px_-4px_rgba(178,58,43,0.6)]'
                    : 'text-kohaku-soft/80 hover:text-kohaku-soft hover:bg-washi/5'
                }`}
              >
                <span className="text-[13px] sm:text-sm leading-tight whitespace-nowrap">
                  {info.label}
                </span>
                <span
                  className={`mt-0.5 text-[10px] sm:text-[11px] leading-tight tabular-nums whitespace-nowrap ${
                    active ? 'text-washi/85' : 'text-kohaku-soft/55'
                  }`}
                >
                  {info.hours}
                </span>
                {info.note && (
                  <span
                    className={`text-[9px] sm:text-[10px] leading-tight whitespace-nowrap ${
                      active ? 'text-washi/70' : 'text-kohaku-soft/45'
                    }`}
                  >
                    {info.note}
                  </span>
                )}
                {openSlot === slot && (
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 rounded-full bg-kohaku px-1.5 py-px text-[9px] leading-tight text-kasshoku-deep font-medium whitespace-nowrap">
                    Open now
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* セクションナビ：サイトのヘッダー（h-16 / md:h-20）の直下に固定 */}
      <nav
        aria-label="Menu sections"
        className="sticky top-16 md:top-20 z-20 mt-6 bg-background/95 backdrop-blur-md border-y border-kasshoku/10 shadow-[0_4px_16px_-8px_rgba(91,58,41,0.15)] py-2.5"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex justify-start overflow-x-auto no-scrollbar gap-1">
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`relative px-3 py-1.5 text-sm font-light rounded-sm transition-all duration-200 whitespace-nowrap ${
                  activeSection === sec.id
                    ? 'text-shibu-aka'
                    : 'text-foreground-soft hover:text-shibu-aka'
                }`}
              >
                {sec.label}
                {activeSection === sec.id && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-shibu-aka"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
