import type { MenuItem, TimeSlot } from '@/domain/types';

/**
 * Server-safe menu display helpers. Lives outside the 'use client' menu components
 * so Server Components (e.g. the guide landing pages) can import real values.
 */
export const TIME_SLOTS: Record<TimeSlot, { label: string; hours: string; note?: string }> = {
  Lunch: { label: 'Lunch', hours: '11:30–14:30' },
  Sunset: { label: 'Sunset', hours: '14:30–17:30' },
  Dinner: { label: 'Dinner', hours: '17:30–22:00' },
  Midnight: { label: 'Late Night', hours: '22:00–23:30', note: 'Wed–Sat' },
};

const yenFormatter = new Intl.NumberFormat('ja-JP');

export function formatYenAmount(value: number): string {
  return `¥${yenFormatter.format(value)}`;
}

/** "Lunch (11:30–14:30) & Dinner (17:30–22:00)" style label for when an item is served. */
export function formatAvailability(slots: MenuItem['availableAt']): string {
  if (!slots || slots.length === 0) return '';
  const parts = slots.map((s) => `${TIME_SLOTS[s].label} (${TIME_SLOTS[s].hours})`);
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} & ${parts[parts.length - 1]}`;
}

/** 今まさに営業中の時間帯（営業時間外なら null）。旅行者の端末は日本時間とは限らないので JST で判定する */
export function getOpenTimeSlot(now: Date = new Date()): TimeSlot | null {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const day = jst.getUTCDay();
  const t = jst.getUTCHours() * 60 + jst.getUTCMinutes();
  if (day === 1 || day === 2) return null; // 月・火 定休
  if (t >= 690 && t < 870) return 'Lunch';
  if (t >= 870 && t < 1050) return 'Sunset';
  if (t >= 1050 && t < 1320) return 'Dinner';
  if ([3, 4, 5, 6].includes(day) && t >= 1320 && t < 1410) return 'Midnight';
  return null;
}

/* ------------------------------------------------------------
 * 価格
 * ---------------------------------------------------------- */

export interface PriceOption {
  key: string;
  label: string;
  price: number;
}

/** 基本のサイズ。あれば一覧の代表価格にし、内訳の先頭に置く */
const BASE_KEYS = ['normal', 'single'];
/** 追加・大盛りの後ろに回す、量を減らしたサイズ */
const SMALLER_KEYS = ['half', 'kake', 'kids'];

const PRICE_LABELS: Record<string, string> = {
  normal: 'Regular',
  '+egg': 'With egg',
};

function priceLabel(key: string): string {
  return PRICE_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

function priceRank(key: string): number {
  if (BASE_KEYS.includes(key)) return 0;
  const smaller = SMALLER_KEYS.indexOf(key);
  return smaller >= 0 ? 2 + smaller : 1;
}

/**
 * 価格の内訳を読みやすい順に並べる。DB の JSON はキーの順番が保証されないため、
 * 「A: 〜」のような記号付きは記号順、それ以外は 基本 → 追加・大（安い順）→ 小さいサイズ とする。
 */
export function getPriceOptions(priceYen: MenuItem['priceYen']): PriceOption[] {
  if (typeof priceYen === 'number') return [];
  const options = Object.entries(priceYen)
    .filter(([, price]) => typeof price === 'number' && !Number.isNaN(price))
    .map(([key, price]) => ({ key, label: priceLabel(key), price }));
  if (options.every((o) => /^[A-Z]:/.test(o.key))) {
    return options.sort((a, b) => a.key.localeCompare(b.key));
  }
  return options.sort((a, b) => priceRank(a.key) - priceRank(b.key) || a.price - b.price);
}

/* ------------------------------------------------------------
 * 食事制限
 * ---------------------------------------------------------- */

export type Diet = 'vegan' | 'vegetarian' | 'gluten-free';

export const DIETS: Record<Diet, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  'gluten-free': 'Gluten-free',
};

function hasTag(item: MenuItem, tag: string): boolean {
  return item.dietary.some((d) => d.toLowerCase() === tag);
}

export function matchesDiet(item: MenuItem, diet: Diet | null): boolean {
  if (!diet) return true;
  return hasTag(item, diet) || (diet === 'vegetarian' && hasTag(item, 'vegan'));
}

/** 「ビーガン版は別価格」のように、食事制限に対応する価格が分かれている場合のそのオプション */
function getDietOption(item: MenuItem, diet: Diet): PriceOption | undefined {
  const options = getPriceOptions(item.priceYen);
  const find = (d: Diet) => options.find((o) => o.key.toLowerCase().includes(d));
  return find(diet) ?? (diet === 'vegetarian' ? find('vegan') : undefined);
}

/**
 * 食事制限のタグ。対応が一部の価格オプションに限られる品は「〜 option」とし、
 * 通常版まで対応していると誤解されないようにする。
 */
export function getDietTags(item: MenuItem): string[] {
  const tags = (Object.keys(DIETS) as Diet[])
    .filter((diet) => hasTag(item, diet))
    // ビーガンならベジタリアンでもあるので重ねて出さない
    .filter((diet) => !(diet === 'vegetarian' && hasTag(item, 'vegan')));
  return tags.map((diet) => (getDietOption(item, diet) ? `${DIETS[diet]} option` : DIETS[diet]));
}

/** 食事制限以外のタグ（pork / spicy / seafood など） */
export function getOtherTags(item: MenuItem): string[] {
  return item.dietary
    .filter((d) => !(d.toLowerCase() in DIETS))
    .map((d) => d.charAt(0).toUpperCase() + d.slice(1));
}

/** 一覧に出す代表価格。絞り込み中は、その食事制限に対応する版の価格を出す */
export function getHeadlinePrice(
  item: MenuItem,
  diet: Diet | null = null
): { prefix?: string; amount: number; note?: string } | null {
  if (typeof item.priceYen === 'number') return { amount: item.priceYen };
  const options = getPriceOptions(item.priceYen);
  if (options.length === 0) return null;

  const dietOption = diet ? getDietOption(item, diet) : undefined;
  if (dietOption) return { amount: dietOption.price, note: dietOption.label };

  const others = options.length - 1;
  const note = others > 0 ? `+${others} ${others === 1 ? 'option' : 'options'}` : undefined;
  if (BASE_KEYS.includes(options[0].key)) return { amount: options[0].price, note };
  const min = Math.min(...options.map((o) => o.price));
  return { prefix: options.some((o) => o.price !== min) ? 'from' : undefined, amount: min };
}
