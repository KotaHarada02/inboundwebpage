import type { Metadata } from 'next';
import FoodAndDrinksClient from './FoodAndDrinksClient';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Food & Drinks — Miso Ramen, Sake & Craft Beer',
  description:
    'Discover Mitsukabose pairings in Osaka: fermented miso ramen, organic Akishika sake from Nose, Minoh craft beer & gluten-free Orizé rice-koji beer.',
  path: '/food-and-drinks',
  ogTitle: 'Food & Drinks — Miso Ramen, Sake & Craft Beer | Mitsukabose',
  image: {
    url: '/images/food-and-drinks/mitsukabose-food.jpg',
    width: 1400,
    height: 912,
    alt: 'Mitsukabose fermented miso ramen and seasonal small plates in Hotarugaike, Osaka',
  },
});

export default function FoodAndDrinksPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Food & Drinks', path: '/food-and-drinks' },
        ]}
      />
      <FoodAndDrinksClient />
    </>
  );
}
