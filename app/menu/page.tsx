import type { Metadata } from 'next';
import MenuClient from './MenuClient';
import { getMenuItems } from '@/domain/services/dataService';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Menu — Miso Ramen, Vegan Tantanmen & Craft Beer',
  description:
    'Explore the Mitsukabose menu in Hotarugaike, Osaka: white & red miso ramen, vegan tantanmen, fermented small plates, Akishika sake & Minoh craft beer.',
  path: '/menu',
  ogTitle: 'Mitsukabose Menu — Miso Ramen, Vegan Tantanmen & Craft Beer',
  image: {
    url: '/images/hero/0303_1N0A1489.jpg',
    width: 1920,
    height: 1280,
    alt: 'Guests dining on bowls of fermented miso ramen at Mitsukabose in Hotarugaike, Osaka',
  },
});

export default function MenuPage() {
  const items = getMenuItems();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Menu', path: '/menu' },
        ]}
      />
      <MenuClient initialItems={items} />
    </>
  );
}
