'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { MenuItemCard } from '@/components/menu/MenuItemCard';

export interface MenuRailProps {
  items: MenuItem[];
  onSelectImage?: (imageUrl: string, alt: string) => void;
}

/**
 * 横スクロールの写真カード列。
 * スマホで「1枚しか見えずスクロールに気づかない」問題への対策として、
 * - 次のカードの端を常に見せる（カード幅をビューポートの約 3/4 に）
 * - 続きがある側をフェードさせ、矢印ボタン（PC）とページ表示「2 / 12」を出す
 * - 初めて画面に入ったとき、一度だけ少し横に揺らして横に動くことを伝える
 */
export function MenuRail({ items, onSelectImage }: MenuRailProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(items.length <= 1);
  const [interacted, setInteracted] = useState(false);

  const cardStep = useCallback(() => {
    const el = scrollerRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap || '0') || 0;
    return first.offsetWidth + gap;
  }, []);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    const step = cardStep();
    if (step > 0) {
      // 最後まで送ったら最後のカードを「現在」とみなす
      const idx = el.scrollLeft >= max - 4 ? items.length - 1 : Math.round(el.scrollLeft / step);
      setCurrent(Math.min(items.length - 1, Math.max(0, idx)));
    }
  }, [cardStep, items.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    update();
    const onScroll = () => update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items, update]);

  // 初回表示時に一度だけ横に揺らす（動きを減らす設定の人には行わない）
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || items.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (el.scrollLeft > 4 || el.scrollWidth <= el.clientWidth) return;
        el.style.scrollSnapType = 'none';
        el.scrollTo({ left: 56, behavior: 'smooth' });
        timer = setTimeout(() => {
          el.scrollTo({ left: 0, behavior: 'smooth' });
          timer = setTimeout(() => {
            el.style.scrollSnapType = '';
          }, 500);
        }, 550);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [items.length]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    setInteracted(true);
    el.scrollBy({ left: dir * cardStep(), behavior: 'smooth' });
  };

  const hasMore = items.length > 1;

  return (
    <div className="relative">
      {/* 位置表示（カードが縦に長くても見えるよう、列の上に置く） */}
      {hasMore && (
        <div className="mb-3 flex items-center gap-3">
          <div className="relative flex-1 h-0.5 bg-kasshoku/10 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-shibu-aka/70 rounded-full transition-[width] duration-300"
              style={{ width: `${((current + 1) / items.length) * 100}%` }}
            />
          </div>
          <span className="text-xs text-muted font-light tabular-nums whitespace-nowrap">
            {current + 1} / {items.length}
          </span>
          {!interacted && atStart && (
            <span className="md:hidden inline-flex items-center gap-0.5 text-xs text-shibu-aka font-light whitespace-nowrap">
              Swipe
              <ChevronRight className="w-3.5 h-3.5 menu-rail-hint" aria-hidden="true" />
            </span>
          )}
        </div>
      )}
      <div className="relative -mx-4">
        <div
          ref={scrollerRef}
          onPointerDown={() => setInteracted(true)}
          onTouchStart={() => setInteracted(true)}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-4 gap-4 px-4 pb-2"
          aria-roledescription="carousel"
        >
          {items.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} onSelectImage={onSelectImage} />
          ))}
          {/* 末尾カードもスナップ位置まで送れるようにする余白 */}
          <div aria-hidden="true" className="flex-none w-px" />
        </div>

        {/* 続きがある側のフェード */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent transition-opacity duration-300 ${
            atStart ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent transition-opacity duration-300 ${
            atEnd ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* PC 用の矢印 */}
        {hasMore && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollByCards(-1)}
              className={`menu-rail-arrow left-2 ${atStart ? 'opacity-0 pointer-events-none' : ''}`}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollByCards(1)}
              className={`menu-rail-arrow right-2 ${atEnd ? 'opacity-0 pointer-events-none' : ''}`}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

    </div>
  );
}
