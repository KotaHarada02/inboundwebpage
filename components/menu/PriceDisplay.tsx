'use client';

import type { MenuItem } from '@/domain/types';
import { formatYenAmount, getPriceOptions } from '@/lib/menuFormat';

export interface PriceBreakdownTableProps {
  priceYen: MenuItem['priceYen'];
  /** 2 列に並べて高さを抑える。長い内訳（「A: small plate & rice」など）があれば 1 列のまま */
  twoColumns?: boolean;
}

/** サイズ・種類ごとの価格。1 つだけの価格（数値）のときは何も出さない */
export function PriceBreakdownTable({ priceYen, twoColumns = false }: PriceBreakdownTableProps) {
  const options = getPriceOptions(priceYen);
  if (options.length === 0) return null;
  const columns = twoColumns && options.every((o) => o.label.length <= 9);

  return (
    <ul className={columns ? 'grid min-[350px]:grid-cols-2 gap-x-6' : 'flow-root'}>
      {options.map((o) => (
        <li key={o.key} className="price-row">
          <span>{o.label}</span>
          <span className="menu-card-price">{formatYenAmount(o.price)}</span>
        </li>
      ))}
    </ul>
  );
}
