'use client';

import { useEffect, useRef } from 'react';
import type { TimeSlot } from '@/domain/types';
import { DIETS, TIME_SLOTS, type Diet } from '@/lib/menuFormat';

export interface MenuFilterBarProps {
  activeTime: TimeSlot;
  onSelectTime: (slot: TimeSlot) => void;
  openSlot: TimeSlot | null;
  diet: Diet | null;
  onSelectDiet: (diet: Diet | null) => void;
  sections: { id: string; label: string }[];
  activeSection: string | null;
  onSelectSection: (id: string) => void;
}

const DIET_CHOICES: { value: Diet | null; label: string }[] = [
  { value: null, label: 'All' },
  ...(Object.keys(DIETS) as Diet[]).map((value) => ({ value, label: DIETS[value] })),
];

export function MenuFilterBar({
  activeTime,
  onSelectTime,
  openSlot,
  diet,
  onSelectDiet,
  sections,
  activeSection,
  onSelectSection,
}: MenuFilterBarProps) {
  const navRef = useRef<HTMLDivElement>(null);

  // 幅が足りず横スクロールになる端末でも、現在のセクション名が見えるようにする
  useEffect(() => {
    const nav = navRef.current;
    const button = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !button) return;
    nav.scrollTo({
      left: button.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [activeSection]);

  return (
    <>
      <div id="menu-filters" className="relative z-10 max-w-4xl mx-auto px-4 scroll-mt-24 md:scroll-mt-28">
        <p id="menu-time-label" className="mb-2 text-sm text-foreground-soft">
          The menu changes by time of day
        </p>
        <div
          role="group"
          aria-labelledby="menu-time-label"
          className="grid grid-cols-4 gap-1 p-1 rounded-md bg-kasshoku-deep"
        >
          {(Object.keys(TIME_SLOTS) as TimeSlot[]).map((slot) => {
            const active = slot === activeTime;
            const info = TIME_SLOTS[slot];
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectTime(slot)}
                className={`relative flex flex-col items-center justify-center rounded-sm px-0.5 py-2 transition-colors ${
                  active ? 'bg-shibu-aka text-washi' : 'text-washi/85 hover:bg-washi/10'
                }`}
              >
                <span className="text-sm leading-tight whitespace-nowrap">{info.label}</span>
                <span className="mt-0.5 text-[11px] sm:text-xs leading-tight tracking-tight tabular-nums whitespace-nowrap">
                  {info.hours}
                </span>
                {info.note && (
                  <span className="text-[11px] leading-tight whitespace-nowrap">{info.note}</span>
                )}
                {openSlot === slot && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-kohaku-soft px-1.5 py-px text-[11px] leading-tight text-kasshoku-deep font-medium whitespace-nowrap">
                    Open now
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div role="group" aria-label="Dietary filter" className="mt-3 flex flex-wrap gap-1.5">
          {DIET_CHOICES.map(({ value, label }) => {
            const active = value === diet;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectDiet(value)}
                className={`min-h-9 px-3 rounded-full border text-[13px] whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-kasshoku-deep text-washi border-kasshoku-deep'
                    : 'bg-background text-foreground-soft border-kasshoku/25 hover:border-kasshoku'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* セクションナビ：サイトのヘッダー（h-16 / md:h-20）の直下に固定 */}
      <nav
        aria-label="Menu sections"
        className="sticky top-16 md:top-20 z-20 mt-4 bg-background border-y border-kasshoku/10"
      >
        <div
          ref={navRef}
          className="relative max-w-4xl mx-auto px-2.5 md:px-1 flex min-[380px]:gap-1 md:gap-2 overflow-x-auto no-scrollbar"
        >
          {sections.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => onSelectSection(sec.id)}
                className={`flex-none min-h-11 px-1.5 md:px-3 text-[13px] md:text-sm whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'text-shibu-aka border-shibu-aka'
                    : 'text-foreground-soft border-transparent hover:text-shibu-aka'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
