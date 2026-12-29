'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Soup } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { hasExistingMenuImage } from '@/lib/existingMenuImages';
import { formatYenAmount, getDietTags, getOtherTags } from '@/lib/menuFormat';
import { ClampedText } from '@/components/menu/ClampedText';
import { PriceBreakdownTable } from '@/components/menu/PriceDisplay';

/**
 * photo: 写真で選ぶ品（ラーメン・一品料理）。大きな写真を上に置く
 * compact: ドリンクやセットなど。写真があれば小さく添え、カードの高さを抑える
 */
export type MenuCardVariant = 'photo' | 'compact';

export interface MenuItemCardProps {
  item: MenuItem;
  variant?: MenuCardVariant;
  /** 1 品だけのときは幅いっぱいに出す */
  fullWidth?: boolean;
  onSelectImage?: (item: MenuItem) => void;
}

/** 横スワイプの 1 枚。全価格・アレルギー・材料はタップなしで見せ、長い説明文だけ 3 行で畳む。 */
export function MenuItemCard({
  item,
  variant = 'photo',
  fullWidth = false,
  onSelectImage,
}: MenuItemCardProps) {
  const [broken, setBroken] = useState(false);
  const hasImage = hasExistingMenuImage(item.imageUrl) && !broken;
  const large = variant === 'photo';
  const dietTags = getDietTags(item);
  const otherTags = getOtherTags(item);

  const photo = hasImage && (
    <button
      type="button"
      aria-label={`Enlarge photo: ${item.name}`}
      onClick={() => onSelectImage?.(item)}
      className={large ? 'menu-photo-large' : 'menu-photo-small'}
    >
      <Image
        src={item.imageUrl}
        alt=""
        fill
        className="object-cover"
        sizes={large ? '320px' : '80px'}
        onError={() => setBroken(true)}
      />
    </button>
  );

  return (
    <li className={`menu-card ${fullWidth ? 'w-full' : 'w-[84vw] max-w-80'}`}>
      {large &&
        (photo || (
          <div className="menu-photo-large flex items-center justify-center">
            <Soup className="w-8 h-8 text-warm-gray" strokeWidth={1.25} aria-hidden="true" />
          </div>
        ))}
      <div className="p-4">
        {!large && photo}
        <div className="flex items-start justify-between gap-3">
          <h3 className="menu-card-name">{item.name}</h3>
          {typeof item.priceYen === 'number' && (
            <span className="menu-card-price">{formatYenAmount(item.priceYen)}</span>
          )}
        </div>
        {(dietTags.length > 0 || otherTags.length > 0) && (
          <p className="text-[13px] leading-5 text-foreground-soft">
            {dietTags.length > 0 && <span className="menu-tag-diet">{dietTags.join(' · ')}</span>}
            {dietTags.length > 0 && otherTags.length > 0 && ' · '}
            {otherTags.join(' · ')}
          </p>
        )}
        <PriceBreakdownTable priceYen={item.priceYen} twoColumns={large || !hasImage} />
        {item.description && <ClampedText text={item.description} subject={item.name} />}
        {(item.allergies.length > 0 || item.ingredients.length > 0) && (
          <p className="menu-card-fact">
            {/* 探しやすいよう、アレルギーは必ず行頭に置く */}
            {item.allergies.length > 0 && (
              <>
                <b>Allergens:</b> {item.allergies.join(', ')}.{' '}
              </>
            )}
            {item.ingredients.length > 0 && (
              <>
                <b>Ingredients:</b> {item.ingredients.join(', ')}.
              </>
            )}
          </p>
        )}
      </div>
    </li>
  );
}
