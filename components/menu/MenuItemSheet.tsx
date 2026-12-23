'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { hasExistingMenuImage } from '@/lib/existingMenuImages';
import { formatAvailability, getDietTags, getOtherTags } from '@/lib/menuFormat';
import { PriceBreakdownTable, formatYenAmount } from '@/components/menu/PriceDisplay';

export interface MenuItemSheetProps {
  item: MenuItem | null;
  onClose: () => void;
}

/**
 * 1 品の詳細。スマホでは下から出るシート、PC では中央のダイアログ。
 * <dialog> を使い、フォーカスの閉じ込め・Esc・閉じたあとのフォーカス復帰はブラウザに任せる。
 */
export function MenuItemSheet({ item, onClose }: MenuItemSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (item && !el.open) {
      el.showModal();
      el.scrollTop = 0;
    }
    if (!item && el.open) el.close();
  }, [item]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="menu-sheet-title"
      className="menu-sheet"
      onClose={onClose}
      onClick={(e) => {
        // 中身は子要素で埋まっているので、dialog 自身へのクリックは背景のクリック
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item && <SheetBody key={item.id} item={item} onClose={onClose} />}
    </dialog>
  );
}

function SheetBody({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const [broken, setBroken] = useState(false);
  const hasImage = hasExistingMenuImage(item.imageUrl) && !broken;
  const dietTags = getDietTags(item);
  const otherTags = getOtherTags(item);

  return (
    <div className="pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="sticky top-0 z-10 h-0 flex justify-end">
        <button type="button" onClick={onClose} aria-label="Close" className="menu-sheet-close">
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {hasImage && (
        <div className="relative aspect-[4/3] bg-background-soft">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 512px"
            onError={() => setBroken(true)}
          />
        </div>
      )}

      <div className="px-5 pt-5">
        <h2
          id="menu-sheet-title"
          className={`font-serif text-2xl leading-snug text-foreground ${hasImage ? '' : 'pr-12'}`}
        >
          {item.name}
        </h2>

        {typeof item.priceYen === 'number' ? (
          <p className="mt-1 text-lg text-foreground tabular-nums">
            {formatYenAmount(item.priceYen)}
          </p>
        ) : (
          <PriceBreakdownTable priceYen={item.priceYen} />
        )}

        {(dietTags.length > 0 || otherTags.length > 0) && (
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
            {dietTags.map((tag) => (
              <span key={tag} className="menu-tag-diet">
                {tag}
              </span>
            ))}
            {otherTags.map((tag) => (
              <span key={tag} className="text-foreground-soft">
                {tag}
              </span>
            ))}
          </p>
        )}

        <div className="mt-4 rounded-md bg-background-soft px-4 py-3 text-sm text-foreground">
          <p>
            <span className="font-medium">Allergens: </span>
            {item.allergies.length > 0 ? item.allergies.join(', ') : 'none listed'}
          </p>
          <p className="mt-0.5 text-foreground-soft">
            If you have an allergy, please tell our staff before ordering.
          </p>
        </div>

        {item.description && (
          <p className="mt-4 text-[15px] leading-relaxed text-foreground-soft">{item.description}</p>
        )}

        <dl className="mt-4 space-y-2 text-sm">
          {item.ingredients.length > 0 && (
            <div>
              <dt className="font-medium text-foreground">Main ingredients</dt>
              <dd className="text-foreground-soft">{item.ingredients.join(', ')}</dd>
            </div>
          )}
          {item.availableAt && item.availableAt.length > 0 && (
            <div>
              <dt className="font-medium text-foreground">Served at</dt>
              <dd className="text-foreground-soft">{formatAvailability(item.availableAt)}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
