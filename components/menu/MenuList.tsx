'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { MenuItem } from '@/domain/types';
import { DietaryBadge } from '@/components/ui/Badge';
import { formatYenAmount } from '@/components/menu/PriceDisplay';

/**
 * 写真なしの品書きリスト（ドリンク・替え玉/ご飯・デザート・限定セット向け）。
 * 1 品 1〜2 行に収め、タップで説明とアレルギー表示を開く。
 */
export function MenuList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10">
      {items.map((item) => (
        <MenuListRow key={item.id} item={item} />
      ))}
    </ul>
  );
}

function priceEntries(priceYen: MenuItem['priceYen']): [string, number][] {
  if (typeof priceYen === 'number') return [];
  return Object.entries(priceYen).filter(
    (e): e is [string, number] => typeof e[1] === 'number' && !Number.isNaN(e[1])
  );
}

function MenuListRow({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  const variants = priceEntries(item.priceYen);
  const single = typeof item.priceYen === 'number' ? item.priceYen : null;
  const hasDetails = Boolean(item.description) || item.allergies.length > 0;

  return (
    <li className="py-3.5">
      <button
        type="button"
        onClick={() => hasDetails && setOpen((v) => !v)}
        aria-expanded={hasDetails ? open : undefined}
        className="w-full text-left flex items-baseline gap-2 group"
      >
        <span className="font-serif text-[15px] text-foreground leading-snug group-hover:text-shibu-aka transition-colors">
          {item.name}
        </span>
        {hasDetails && (
          <ChevronDown
            className={`w-3.5 h-3.5 flex-none text-muted transition-transform duration-200 translate-y-0.5 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        )}
        <span aria-hidden="true" className="flex-1 min-w-4 border-b border-dotted border-kasshoku/25" />
        {single !== null && (
          <span className="text-sm text-foreground tabular-nums whitespace-nowrap">
            {formatYenAmount(single)}
          </span>
        )}
      </button>

      {variants.length > 0 && (
        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
          {variants.map(([label, price]) => (
            <li key={label} className="text-xs font-light text-muted whitespace-nowrap">
              {label} <span className="text-foreground tabular-nums">{formatYenAmount(price)}</span>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <div className="mt-2 space-y-2">
          {item.description && (
            <p className="text-xs text-foreground-soft font-light leading-relaxed">
              {item.description}
            </p>
          )}
          {(item.dietary.length > 0 || item.allergies.length > 0) && (
            <div className="flex flex-wrap items-center gap-1">
              {item.dietary.map((opt) => (
                <DietaryBadge key={opt} option={opt} />
              ))}
              {item.allergies.length > 0 && (
                <span className="text-[11px] text-shibu-aka font-light">
                  Contains: {item.allergies.join(', ')}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </li>
  );
}
