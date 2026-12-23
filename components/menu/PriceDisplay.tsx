'use client';

import type { MenuItem } from '@/domain/types';
import { formatYenAmount, getPriceOptions } from '@/lib/menuFormat';

export { formatYenAmount };

export function PriceBreakdownTable({ priceYen }: { priceYen: MenuItem['priceYen'] }) {
  const options = getPriceOptions(priceYen);
  if (options.length === 0) return null;

  return (
    <ul className="mt-3 divide-y divide-kasshoku/10 border-y border-kasshoku/10">
      {options.map((o) => (
        <li key={o.key} className="flex justify-between gap-4 py-2 text-[15px]">
          <span className="text-foreground-soft">{o.label}</span>
          <span className="text-foreground tabular-nums whitespace-nowrap">
            {formatYenAmount(o.price)}
          </span>
        </li>
      ))}
    </ul>
  );
}
