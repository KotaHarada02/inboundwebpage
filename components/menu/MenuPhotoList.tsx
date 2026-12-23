'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Soup } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { hasExistingMenuImage } from '@/lib/existingMenuImages';
import {
  formatYenAmount,
  getDietTags,
  getHeadlinePrice,
  getOtherTags,
  type Diet,
} from '@/lib/menuFormat';

export interface MenuPhotoListProps {
  items: MenuItem[];
  diet?: Diet | null;
  /** 品数の多いセクション用。写真を小さく、説明を 1 行にする */
  compact?: boolean;
  onSelect: (item: MenuItem) => void;
}

/**
 * 写真つきの縦の一覧（ラーメン・一品料理）。
 * 1 画面で複数の品を見比べられるようにし、サイズ別価格や説明の全文は詳細シートに回す。
 */
export function MenuPhotoList({ items, diet = null, compact = false, onSelect }: MenuPhotoListProps) {
  return (
    <ul className="md:grid md:grid-cols-2 md:gap-x-10">
      {items.map((item) => (
        <MenuPhotoRow
          key={item.id}
          item={item}
          diet={diet}
          compact={compact}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

function MenuPhotoRow({
  item,
  diet,
  compact,
  onSelect,
}: {
  item: MenuItem;
  diet: Diet | null;
  compact: boolean;
  onSelect: (item: MenuItem) => void;
}) {
  const price = getHeadlinePrice(item, diet);
  const dietTags = getDietTags(item);
  const otherTags = getOtherTags(item);

  return (
    <li className={`menu-photo-row group ${compact ? 'py-3' : 'py-4'}`}>
      <MenuThumb item={item} compact={compact} />
      <div className="min-w-0 flex-1">
        <h3 className="menu-row-name">
          {/* after: で行全体をタップ領域にする */}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onSelect(item)}
            className="menu-row-button"
          >
            {item.name}
          </button>
        </h3>
        {price && (
          <p className="mt-0.5 text-[15px] text-foreground tabular-nums">
            {price.prefix && <span className="text-xs text-foreground-soft">{price.prefix} </span>}
            {formatYenAmount(price.amount)}
            {price.note && <span className="ml-2 text-xs text-foreground-soft">{price.note}</span>}
          </p>
        )}
        <p className={`menu-row-desc ${compact ? 'line-clamp-1' : 'line-clamp-2'}`}>{item.description}</p>
        {(dietTags.length > 0 || otherTags.length > 0) && (
          <p className="mt-1 flex flex-wrap gap-x-2.5 gap-y-1 text-xs">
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
      </div>
    </li>
  );
}

function MenuThumb({ item, compact }: { item: MenuItem; compact: boolean }) {
  const [broken, setBroken] = useState(false);
  const hasImage = hasExistingMenuImage(item.imageUrl) && !broken;

  return (
    <div className={`menu-thumb ${compact ? 'w-20 h-20' : 'w-28 h-28'}`}>
      {hasImage ? (
        <Image
          src={item.imageUrl}
          alt=""
          fill
          className="object-cover"
          sizes="112px"
          onError={() => setBroken(true)}
        />
      ) : (
        <Soup className="w-7 h-7 text-warm-gray" strokeWidth={1.25} aria-hidden="true" />
      )}
    </div>
  );
}
