import Image from 'next/image';
import Link from 'next/link';
import { getMenuItemById } from '@/domain/services/dataService';
import { formatYenAmount } from '@/lib/menuFormat';
import type { MenuItem } from '@/domain/types';

function readPrice(item: MenuItem | undefined, key: string): number | undefined {
  if (!item) return undefined;
  if (typeof item.priceYen === 'number') return item.priceYen;
  const val = item.priceYen[key];
  return typeof val === 'number' ? val : undefined;
}

interface FeaturedBowl {
  id: string;
  priceKey: string;
  title: string;
  meta: string;
  description: string;
  href: string;
}

const FEATURED_BOWLS: FeaturedBowl[] = [
  {
    id: 'white-miso',
    priceKey: 'normal',
    title: 'White Miso Ramen',
    meta: 'Lunch · Sunset · Dinner · Kids size available',
    description:
      'Our original bowl: smooth white miso and Japanese dashi topped with pork chashu, house-made chicken meatballs, and crisp scallions.',
    href: '/menu',
  },
  {
    id: 'red-miso',
    priceKey: 'normal',
    title: 'Red Miso Ramen',
    meta: 'Dinner',
    description:
      'A blend of aged red misos with deep, savory umami, paired with medium-thick noodles and tender chashu.',
    href: '/menu',
  },
  {
    id: 'vegan-tantanmen',
    priceKey: 'vegan',
    title: 'Vegan Tantanmen',
    meta: '100% Plant-Based · Dinner',
    description:
      'Shiitake, kombu, soy milk, and Akishika sake lees finished with Toyono miso and pea-protein miso on rice noodles.',
    href: '/vegan-ramen-osaka',
  },
];

export default function SignatureBowlsSection() {
  const vegiMiso = getMenuItemById('vegi-miso');
  const vegiMisoPrice = readPrice(vegiMiso, 'normal');

  return (
    <section id="bowls" aria-labelledby="bowls-heading" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <h2
              id="bowls-heading"
              className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
            >
              Signature Miso Bowls
            </h2>
            <p className="mt-2.5 text-foreground-soft font-light leading-relaxed">
              Brewed around regional Japanese misos, from our mild original white miso to 100% plant-based tantanmen.
            </p>
          </div>
          <Link
            href="/menu"
            className="text-sm text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors whitespace-nowrap self-start sm:self-end"
          >
            See full English menu
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {FEATURED_BOWLS.map((bowl) => {
            const item = getMenuItemById(bowl.id);
            if (!item) return null;
            const price = readPrice(item, bowl.priceKey);

            return (
              <Link
                key={bowl.id}
                href={bowl.href}
                className="group block focus-visible:outline-kohaku"
              >
                <div className="relative aspect-[3/2] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                  <Image
                    src={item.imageUrl}
                    alt={`${bowl.title} at Mitsukabose`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-light text-foreground group-hover:text-shibu-aka transition-colors">
                    {bowl.title}
                  </h3>
                  {price !== undefined && (
                    <span className="text-sm text-foreground font-normal tabular-nums flex-none">
                      {formatYenAmount(price)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted font-light">{bowl.meta}</p>
                <p className="mt-2 text-sm text-foreground-soft font-light leading-relaxed">
                  {bowl.description}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-kasshoku/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-foreground-soft font-light">
          <p>
            Looking for vegan or gluten-free ramen at lunch? Try our{' '}
            <strong className="font-medium text-foreground">Vegetable Miso Ramen</strong>
            {vegiMisoPrice !== undefined && (
              <span className="tabular-nums"> ({formatYenAmount(vegiMisoPrice)})</span>
            )}
            , served lunch &amp; dinner with optional gluten-free noodles.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 whitespace-nowrap self-start sm:self-auto">
            <Link
              href="/miso-ramen-osaka"
              className="text-foreground-soft hover:text-shibu-aka underline underline-offset-4 transition-colors"
            >
              Osaka miso ramen guide
            </Link>
            <Link
              href="/vegan-ramen-osaka"
              className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors"
            >
              Vegan &amp; gluten-free guide
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
