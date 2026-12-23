'use client';

import { ChevronRight } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { formatYenAmount, getDietTags, getPriceOptions } from '@/lib/menuFormat';

export interface MenuListProps {
  items: MenuItem[];
  onSelect: (item: MenuItem) => void;
  /** 品名だけでは内容が分からないもの（限定セットなど）に説明を添える */
  showDescription?: boolean;
}

/**
 * 写真なしの品書きリスト（ドリンク・替え玉/ご飯・デザート・限定セット向け）。
 * 価格は一覧ですべて見せ、説明とアレルギー表示は詳細シートで開く。
 */
export function MenuList({ items, onSelect, showDescription = false }: MenuListProps) {
  return (
    <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10">
      {items.map((item) => (
        <MenuListRow
          key={item.id}
          item={item}
          onSelect={onSelect}
          showDescription={showDescription}
        />
      ))}
    </ul>
  );
}

function MenuListRow({
  item,
  onSelect,
  showDescription,
}: {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  showDescription: boolean;
}) {
  const options = getPriceOptions(item.priceYen);
  const single = typeof item.priceYen === 'number' ? item.priceYen : null;
  // 「A: small plate & rice」のように長い内訳は、横に流さず 1 行ずつ価格をそろえる
  const stacked = options.some((o) => o.label.length > 14);
  // ドリンクはほぼ全品がビーガンなので、一覧では見分けに役立つグルテンフリーだけ出す
  const glutenFreeTag = getDietTags(item).find((tag) => tag.startsWith('Gluten-free'));

  return (
    <li className="relative py-3 group">
      <div className="flex items-start gap-2">
        <h3 className="menu-row-name">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onSelect(item)}
            className="menu-row-button"
          >
            {item.name}
          </button>
        </h3>
        <span aria-hidden="true" className="flex-1 min-w-2" />
        {single !== null && (
          <span className="text-[15px] leading-[22px] text-foreground tabular-nums whitespace-nowrap">
            {formatYenAmount(single)}
          </span>
        )}
        <ChevronRight className="w-4 h-4 mt-[3px] flex-none text-warm-gray" aria-hidden="true" />
      </div>

      {showDescription && <p className="menu-row-desc line-clamp-2 pr-6">{item.description}</p>}

      {options.length > 0 && (
        <ul className={stacked ? 'mt-1.5 pr-6 space-y-1' : 'mt-1 pr-6 flex flex-wrap gap-x-4 gap-y-0.5'}>
          {options.map((o) => (
            <li
              key={o.key}
              className={`text-[13px] text-foreground-soft ${
                stacked ? 'flex justify-between gap-3' : 'whitespace-nowrap'
              }`}
            >
              {o.label}{' '}
              <span className="text-foreground tabular-nums">{formatYenAmount(o.price)}</span>
            </li>
          ))}
        </ul>
      )}
      {glutenFreeTag && (
        <p className="mt-1 text-xs">
          <span className="menu-tag-diet">{glutenFreeTag}</span>
        </p>
      )}
    </li>
  );
}
