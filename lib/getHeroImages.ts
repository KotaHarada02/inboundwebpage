export interface HeroImage {
  src: string;
  alt: string;
}

// Workers 実行時はファイルシステムを走査できないため、public/images/hero/ の実在ファイルを静的に列挙する。
// ヒーロー画像を追加・削除したらこの配列も更新すること。
const HERO_IMAGES: readonly HeroImage[] = [
  {
    src: '/images/hero/0031_1N0A0880.jpg',
    alt: 'Circular Mitsukabose wall illustration adorned with metal butterflies inside the restaurant',
  },
  {
    src: '/images/hero/0054_1N0A0937.jpg',
    alt: 'Smiling Mitsukabose chef presenting a tray of fermented small dishes across the open kitchen counter',
  },
  {
    src: '/images/hero/0138_1N0A1102.jpg',
    alt: 'Bartender pouring golden Minoh craft beer from a tap into a branded pint glass',
  },
  {
    src: '/images/hero/0303_1N0A1489.jpg',
    alt: 'Guests enjoying bowls of miso ramen inside Mitsukabose in front of the arched evening window',
  },
  {
    src: '/images/hero/akishika-tasankoubo.jpg',
    alt: 'Bottle of Akishika Junmai Nama Genshu sake on a wooden counter at Mitsukabose',
  },
] as const;

export function getHeroImages(): HeroImage[] {
  return [...HERO_IMAGES];
}
