export interface HeroImage {
  src: string;
  alt: string;
}

// Workers 実行時はファイルシステムを走査できないため、public/images/hero/ の実在ファイルを静的に列挙する。
// ヒーロー画像を追加・削除したらこの配列も更新すること。
const HERO_IMAGES: readonly HeroImage[] = [
  {
    src: '/images/hero/0303_1N0A1489.jpg',
    alt: 'Guests enjoying bowls of fermented miso ramen in front of the arched evening window at Mitsukabose',
  },
  {
    src: '/images/menu/red-miso.jpg',
    alt: 'Bowl of fermented Red Miso Ramen topped with pork chashu, house-made chicken meatballs, and fresh green onions',
  },
  {
    src: '/images/food-and-drinks/minoh.jpg',
    alt: 'Freshly poured pint of Minoh craft beer alongside Minoh Stout and W-IPA bottles on a wooden counter',
  },
  {
    src: '/images/hero/0054_1N0A0937.jpg',
    alt: 'Mitsukabose chef presenting a tray of fermented small dishes across the open kitchen counter',
  },
] as const;

export function getHeroImages(): HeroImage[] {
  return [...HERO_IMAGES];
}
