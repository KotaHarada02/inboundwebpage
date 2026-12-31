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

export default function FermentationCraftSection() {
  const minohPrice = readPrice(getMenuItemById('draft-regular'), '265ml');
  const akishikaPrice = readPrice(getMenuItemById('junmai'), '1 go (180ml)');
  const tastingPrice = readPrice(getMenuItemById('akishika-tasting'), '30ml × 3 kinds');
  const orizePrice = readPrice(getMenuItemById('orize-malt-pale-ale'), '265ml');

  const producers = [
    {
      name: 'Minoh Beer',
      priceLabel: minohPrice !== undefined ? `from ${formatYenAmount(minohPrice)}` : undefined,
      description: 'Draft pints and bottles brewed at the foot of Minoh’s mountains.',
    },
    {
      name: 'Akishika Sake',
      priceLabel:
        akishikaPrice !== undefined && tastingPrice !== undefined
          ? `from ${formatYenAmount(akishikaPrice)} · 3-pour flight ${formatYenAmount(tastingPrice)}`
          : undefined,
      description: 'Pesticide-free rice sake grown and brewed in Nose Town.',
    },
    {
      name: 'Orizé Brewing',
      priceLabel: orizePrice !== undefined ? `from ${formatYenAmount(orizePrice)}` : undefined,
      description: 'Gluten-free craft ales fermented with rice koji instead of barley malt.',
    },
  ];

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="py-16 md:py-24 bg-background-soft/55 border-y border-kasshoku/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <h2
              id="craft-heading"
              className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide leading-snug text-balance"
            >
              Fermented in Northern Osaka
            </h2>
            <p className="mt-4 text-foreground-soft font-light leading-relaxed">
              Hotarugaike sits at the gateway to Osaka’s Hokusetsu foothills, where mountain water and
              small-batch fermentation thrive. Alongside our miso broths, we pour craft beers and
              organic sake from neighboring brewers.
            </p>

            <ul className="mt-6 divide-y divide-kasshoku/12 border-y border-kasshoku/12">
              {producers.map((producer) => (
                <li key={producer.name} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-light text-foreground">
                      {producer.name}
                    </h3>
                    {producer.priceLabel && (
                      <span className="text-xs text-muted font-light tabular-nums">
                        {producer.priceLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-foreground-soft font-light leading-relaxed">
                    {producer.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link
                href="/food-and-drinks"
                className="inline-flex items-center px-6 py-3 border border-kasshoku/30 hover:border-shibu-aka text-foreground hover:text-shibu-aka text-xs tracking-[0.18em] uppercase font-light rounded-sm transition-colors duration-200"
              >
                Explore Beer &amp; Sake
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <figure>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                <Image
                  src="/images/hero/0138_1N0A1102.jpg"
                  alt="Bartender pouring golden Minoh craft beer from a tap into a branded pint glass"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-muted font-light">
                Minoh Beer poured on tap
              </figcaption>
            </figure>

            <figure>
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                <Image
                  src="/images/hero/akishika-tasankoubo.jpg"
                  alt="Bottle of Akishika organic Junmai Nama Genshu sake on a wooden counter at Mitsukabose"
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-muted font-light">
                Akishika organic sake, Nose Town
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
