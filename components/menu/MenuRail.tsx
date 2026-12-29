'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { MenuItemCard, type MenuCardVariant } from '@/components/menu/MenuItemCard';

export interface MenuRailProps {
  items: MenuItem[];
  variant?: MenuCardVariant;
  onSelectImage?: (item: MenuItem) => void;
}

/** キーボードの ← → を受け取る列：フォーカスのある列、なければ画面の中央に最も近い列 */
function findKeyboardRail(): Element | null {
  const focused = document.activeElement?.closest('[data-menu-rail]');
  if (focused) return focused;
  const middle = window.innerHeight / 2;
  let nearest: Element | null = null;
  let nearestDistance = Infinity;
  document.querySelectorAll('[data-menu-rail]').forEach((rail) => {
    const { top, bottom } = rail.getBoundingClientRect();
    if (bottom < 0 || top > window.innerHeight) return;
    const distance = Math.max(top - middle, middle - bottom, 0);
    if (distance < nearestDistance) {
      nearest = rail;
      nearestDistance = distance;
    }
  });
  return nearest;
}

/**
 * 横スワイプのカード列。スワイプのほか、← → のボタンとキーボードでも 1 枚ずつ送れる。
 * 横に続きがあることを伝えるため、
 * - 次のカードの端を常に見せ、続きがある側をフェードさせる
 * - ボタンの横に「2 / 12」を出す
 * - 初めて画面に入ったとき、一度だけ少し横に揺らす
 */
export function MenuRail({ items, variant = 'photo', onSelectImage }: MenuRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  /** ボタンで送っている途中の行き先。続けて押したときに、途中の位置ではなくここから数える */
  const pendingLeft = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(items.length <= 1);
  const hasMore = items.length > 1;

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

  // 中身の品が変わったときだけ先頭に戻す。items は親の再描画のたびに新しい配列になるので、
  // それを条件にすると、縦スクロールや写真の拡大だけで 1 枚目に戻ってしまう。
  const itemKey = items.map((item) => item.id).join(',');
  useEffect(() => {
    pendingLeft.current = null;
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
  }, [itemKey]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    update();
    const onScroll = () => {
      update();
      const target = pendingLeft.current;
      if (target !== null && Math.abs(el.scrollLeft - target) <= 2) pendingLeft.current = null;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [itemKey, update]);

  // 初回表示時に一度だけ横に揺らす（動きを減らす設定の人には行わない）
  const nudgeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cancelNudge = useCallback(() => {
    clearTimeout(nudgeTimer.current);
    if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
  }, []);
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || items.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (el.scrollLeft > 4 || el.scrollWidth <= el.clientWidth) return;
        el.style.scrollSnapType = 'none';
        el.scrollTo({ left: 56, behavior: 'smooth' });
        nudgeTimer.current = setTimeout(() => {
          el.scrollTo({ left: 0, behavior: 'smooth' });
          nudgeTimer.current = setTimeout(cancelNudge, 500);
        }, 550);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelNudge();
    };
  }, [items.length, cancelNudge]);

  const move = useCallback(
    (dir: 1 | -1) => {
      const el = scrollerRef.current;
      const step = cardStep();
      if (!el || step === 0) return;
      cancelNudge();
      // PC では数枚が同時に見えて末尾の位置がカードの境目とずれるので、番号ではなく位置から次の境目を求める
      const from = (pendingLeft.current ?? el.scrollLeft) / step;
      const next = dir > 0 ? Math.floor(from + 0.05) + 1 : Math.ceil(from - 0.05) - 1;
      const left = Math.min(el.scrollWidth - el.clientWidth, Math.max(0, next * step));
      if (Math.abs(left - el.scrollLeft) <= 2) return;
      pendingLeft.current = left;
      el.scrollTo({ left, behavior: 'smooth' });
    },
    [cardStep, cancelNudge]
  );

  useEffect(() => {
    if (!hasMore) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // 写真の拡大中は、背後のカードを動かさない
      if (document.querySelector('[role="dialog"]')) return;
      if (findKeyboardRail() !== railRef.current) return;
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasMore, move]);

  // 指でスワイプし始めたら、ボタンで向かっていた行き先は忘れる
  const onUserScroll = () => {
    pendingLeft.current = null;
    cancelNudge();
  };

  return (
    <div ref={railRef} data-menu-rail>
      {hasMore && (
        <div className="mb-2 flex items-center gap-2">
          <div className="relative flex-1 h-0.5 bg-kasshoku/10 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-shibu-aka/70 rounded-full transition-[width] duration-300"
              style={{ width: `${((current + 1) / items.length) * 100}%` }}
            />
          </div>
          {/* 端でも disabled にはしない（キーボード操作中にフォーカスが外れるため） */}
          <button
            type="button"
            aria-label="Previous item"
            aria-disabled={atStart}
            onClick={() => move(-1)}
            className="menu-rail-arrow ml-1"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <span className="min-w-12 text-center text-sm text-foreground-soft tabular-nums whitespace-nowrap">
            {current + 1} / {items.length}
          </span>
          <button
            type="button"
            aria-label="Next item"
            aria-disabled={atEnd}
            onClick={() => move(1)}
            className="menu-rail-arrow"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="relative -mx-4">
        <ul
          ref={scrollerRef}
          onTouchStart={onUserScroll}
          onWheel={onUserScroll}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-4 gap-3 px-4 pb-1"
        >
          {items.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              variant={variant}
              fullWidth={!hasMore}
              onSelectImage={onSelectImage}
            />
          ))}
        </ul>

        {/* 続きがある側のフェード */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-background to-transparent transition-opacity duration-300 ${
            atStart ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-background to-transparent transition-opacity duration-300 ${
            atEnd ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
