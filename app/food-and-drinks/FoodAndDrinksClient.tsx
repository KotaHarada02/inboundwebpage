import Image from 'next/image';
import Link from 'next/link';
import { getMenuItemById, getMenuItemsByIds } from '@/domain/services/dataService';
import { formatYenAmount } from '@/lib/menuFormat';
import type { MenuItem } from '@/domain/types';

const MINOH_IDS = [
  'draft-regular',
  'draft-seasonal',
  'pilsner',
  'pale-ale',
  'weizen',
  'stout',
  'osaru-ipa',
  'w-ipa',
];

const ORIZE_IDS = [
  'orize-malt-pale-ale',
  'japanese-white-no9-barrel',
  'parallel-ipa',
  'black-head-ipa',
  'oryzae-golden-ale',
];

const AKISHIKA_IDS = [
  'akishika-tasting',
  'junmai',
  'junmai-daiginjo',
  'aged-limited',
  'akishika-highball',
  'ringo-cocktail',
];

function readPrice(item: MenuItem | undefined, key: string): number | undefined {
  if (!item) return undefined;
  if (typeof item.priceYen === 'number') return item.priceYen;
  const val = item.priceYen[key];
  return typeof val === 'number' ? val : undefined;
}

function formatPriceSummary(priceYen: MenuItem['priceYen']): string {
  if (typeof priceYen === 'number') return formatYenAmount(priceYen);
  const entries = Object.entries(priceYen).filter(
    (entry): entry is [string, number] => typeof entry[1] === 'number'
  );
  if (entries.length === 0) return '';
  if (entries.length <= 3) {
    return entries.map(([label, price]) => `${label} ${formatYenAmount(price)}`).join(' / ');
  }
  return `from ${formatYenAmount(Math.min(...entries.map(([, price]) => price)))}`;
}

function getShortDescription(description: string): string {
  const cleaned = description
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('•') && !line.startsWith('Available in'))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  const match = cleaned.match(/^[^.!?]+[.!?]/);
  return match ? match[0] : cleaned;
}

function TastingList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="divide-y divide-kasshoku/12 border-y border-kasshoku/12">
      {items.map((item) => (
        <li key={item.id} className="py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-serif text-lg font-light text-foreground">{item.name}</h3>
            <span className="text-xs sm:text-sm text-foreground font-light tabular-nums">
              {formatPriceSummary(item.priceYen)}
            </span>
          </div>
          <p className="mt-1 text-sm text-foreground-soft font-light leading-relaxed">
            {getShortDescription(item.description)}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function FoodAndDrinksClient() {
  const minohBeers = getMenuItemsByIds(MINOH_IDS);
  const orizeBeers = getMenuItemsByIds(ORIZE_IDS);
  const akishikaSakes = getMenuItemsByIds(AKISHIKA_IDS);

  const whiteMiso = getMenuItemById('white-miso');
  const toyonoRamen = getMenuItemById('toyono-ramen');
  const veganTantanmen = getMenuItemById('vegan-tantanmen');

  const pairings = [
    whiteMiso && {
      key: whiteMiso.id,
      title: 'White Miso Ramen',
      imageUrl: whiteMiso.imageUrl,
      alt: 'White Miso Ramen at Mitsukabose',
      price: readPrice(whiteMiso, 'normal'),
      meta: 'Lunch · Sunset · Dinner',
      description:
        'Smooth white miso and Japanese dashi; clean match for Minoh Pilsner or chilled Akishika Junmai.',
      href: '/menu',
    },
    toyonoRamen && {
      key: toyonoRamen.id,
      title: 'TOYONO Ramen',
      imageUrl: toyonoRamen.imageUrl,
      alt: 'TOYONO Ramen made with Kaachan Miso at Mitsukabose',
      price: readPrice(toyonoRamen, 'normal'),
      meta: 'Dinner · Late Night',
      description:
        'Handcrafted Toyono Town Kāchan Miso and roasted seaweed, with optional asari clams.',
      href: '/menu',
    },
    veganTantanmen && {
      key: veganTantanmen.id,
      title: 'Vegan Tantanmen',
      imageUrl: veganTantanmen.imageUrl,
      alt: 'Vegan Tantanmen with plant-based meat miso at Mitsukabose',
      price: readPrice(veganTantanmen, 'vegan'),
      meta: '100% Plant-Based · Dinner',
      description:
        '100% plant-based shiitake and kombu broth finished with soy milk and Akishika sake lees.',
      href: '/vegan-ramen-osaka',
    },
    {
      key: 'fermented-plates',
      title: 'Fermented Small Plates',
      imageUrl: '/images/menu/fermentation-gozen.jpg',
      alt: 'Assortment of fermented small plates served on a wooden tray at Mitsukabose',
      price: undefined,
      meta: 'Seasonal sides & accompaniments',
      description:
        'House pickles, sake-lees dishes, and small plates made to share over beer and sake.',
      href: '/menu#section-small-plates',
    },
  ].filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <div className="min-h-screen bg-background">
      {/* Photographic Hero */}
      <section aria-label="Food and drinks hero" className="relative w-full bg-kasshoku-deep">
        <div className="relative w-full min-h-[46vh] md:min-h-[52vh] flex items-end overflow-hidden bg-kasshoku-deep">
          <div className="absolute inset-0">
            <Image
              src="/images/food-and-drinks/minoh.jpg"
              alt="Freshly poured Minoh craft beer alongside Minoh Stout and W-IPA bottles on a wooden counter"
              fill
              sizes="100vw"
              priority
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1F1A14]/92 via-[#1F1A14]/52 to-[#1F1A14]/20 md:bg-gradient-to-r md:from-[#1F1A14]/70 md:via-[#1F1A14]/25 md:to-transparent"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#1F1A14]/88 via-[#1F1A14]/25 to-transparent"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-10 md:pb-12">
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-washi leading-[1.12] tracking-wide max-w-3xl text-balance">
              <span className="block font-sans text-xs sm:text-sm tracking-[0.22em] text-kohaku-soft mb-3 font-normal">
                Food &amp; Drinks · 料理と飲み物
              </span>
              Osaka Craft Beer, Organic Sake &amp; Miso
            </h1>
            <p className="mt-4 text-base md:text-lg text-washi/85 font-light leading-relaxed max-w-2xl">
              Small-batch beers and organic sake from neighboring brewers in northern Osaka and
              Wakayama, poured alongside our fermented miso bowls.
            </p>
          </div>
        </div>

        {/* Section jump bar */}
        <nav
          aria-label="Food and drinks sections"
          className="bg-kasshoku-deep text-washi/90 border-t border-washi/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#minoh" className="hover:text-kohaku-soft transition-colors whitespace-nowrap">
                Minoh Beer
              </a>
              <a href="#orize" className="hover:text-kohaku-soft transition-colors whitespace-nowrap">
                Orizé Gluten-Free Beer
              </a>
              <a href="#akishika" className="hover:text-kohaku-soft transition-colors whitespace-nowrap">
                Akishika Sake
              </a>
              <a href="#miso-food" className="hover:text-kohaku-soft transition-colors whitespace-nowrap">
                Miso &amp; Small Plates
              </a>
            </div>
            <Link
              href="/menu"
              className="text-kohaku-soft hover:text-washi underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Full Menu &amp; Prices
            </Link>
          </div>
        </nav>
      </section>

      {/* Minoh Beer */}
      <section id="minoh" aria-labelledby="minoh-heading" className="py-16 md:py-24 bg-background scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <figure className="lg:col-span-5">
              <div className="relative aspect-[3/2] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                <Image
                  src="/images/menu/draft-regular.jpg"
                  alt="Bartender leveling the foam on a freshly poured pint of Minoh Beer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-muted font-light">
                Minoh Beer poured fresh on tap
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <h2
                id="minoh-heading"
                className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
              >
                Minoh Beer
              </h2>
              <p className="mt-3 text-foreground-soft font-light leading-relaxed mb-6">
                Established in 1997 at the foot of Minoh’s mountains in northern Osaka, this
                family-run brewery is led by the Ohshita sisters. We pour their seasonal taps and
                signature bottles alongside every bowl.
              </p>
              <TastingList items={minohBeers} />
            </div>
          </div>
        </div>
      </section>

      {/* Orizé Brewing */}
      <section
        id="orize"
        aria-labelledby="orize-heading"
        className="py-16 md:py-24 bg-background-soft/55 border-y border-kasshoku/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <h2
                id="orize-heading"
                className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
              >
                Orizé Brewing
              </h2>
              <p className="mt-3 text-foreground-soft font-light leading-relaxed mb-6">
                Founded in Wakayama in 2019, Orizé is a pioneering nano-brewery fermenting
                gluten-free craft ales with rice koji instead of barley malt. Crisp, aromatic, and
                naturally aligned with our fermentation kitchen.
              </p>
              <TastingList items={orizeBeers} />
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 grid grid-cols-2 gap-4">
              <figure>
                <div className="relative aspect-square rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                  <Image
                    src="/images/menu/orize-malt-pale-ale.jpg"
                    alt="Orizé Malt Pale Ale gluten-free craft beer bottle and glass"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-muted font-light">
                  Orizé Malt Pale Ale
                </figcaption>
              </figure>
              <figure>
                <div className="relative aspect-square rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                  <Image
                    src="/images/menu/japanese-white-no9-barrel.jpg"
                    alt="Japanese White No.9 barrel-fermented gluten-free rice koji ale"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-muted font-light">
                  Japanese White No.9
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Akishika Sake */}
      <section id="akishika" aria-labelledby="akishika-heading" className="py-16 md:py-24 bg-background scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <figure className="lg:col-span-5">
              <div className="relative aspect-[3/4] max-w-[420px] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                <Image
                  src="/images/food-and-drinks/akishika-sake.jpg"
                  alt="Bottles of Akishika organic sake with a poured glass on a wooden counter"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-muted font-light">
                Akishika Sake Brewery, Nose Town
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <h2
                id="akishika-heading"
                className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
              >
                Akishika Sake
              </h2>
              <p className="mt-3 text-foreground-soft font-light leading-relaxed mb-6">
                Brewing since 1886 in the mountains of Nose Town, Akishika cultivates its own
                pesticide-free rice for dry, structured sake rich in natural umami. Its bright
                acidity cuts cleanly through warm miso broth.
              </p>
              <TastingList items={akishikaSakes} />
            </div>
          </div>
        </div>
      </section>

      {/* Miso Bowls & Fermented Plates */}
      <section
        id="miso-food"
        aria-labelledby="miso-food-heading"
        className="pt-16 md:pt-24 pb-4 bg-background-soft/55 border-t border-kasshoku/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2
                id="miso-food-heading"
                className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
              >
                Miso Bowls &amp; Fermented Plates
              </h2>
              <p className="mt-2.5 text-foreground-soft font-light leading-relaxed">
                Regional Japanese misos and seasonal fermentation sides designed to pair with beer
                and sake.
              </p>
            </div>
            <Link
              href="/menu"
              className="text-sm text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors whitespace-nowrap self-start sm:self-end"
            >
              See full menu
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {pairings.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="group block focus-visible:outline-kohaku"
              >
                <div className="relative aspect-[3/2] rounded-sm overflow-hidden border border-kasshoku/10 bg-background-soft">
                  <Image
                    src={item.imageUrl}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-light text-foreground group-hover:text-shibu-aka transition-colors">
                    {item.title}
                  </h3>
                  {item.price !== undefined && (
                    <span className="text-sm text-foreground font-normal tabular-nums flex-none">
                      {formatYenAmount(item.price)}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted font-light">{item.meta}</p>
                <p className="mt-2 text-sm text-foreground-soft font-light leading-relaxed">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-kasshoku/12 flex flex-wrap items-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-6 py-3 bg-shibu-aka hover:bg-shibu-aka-deep text-washi text-xs sm:text-sm tracking-[0.16em] uppercase font-light rounded-sm transition-colors duration-200"
            >
              See Full English Menu
            </Link>
            <Link
              href="/vegan-ramen-osaka"
              className="inline-flex items-center justify-center px-6 py-3 border border-kasshoku/30 hover:border-shibu-aka text-foreground hover:text-shibu-aka text-xs sm:text-sm tracking-[0.16em] uppercase font-light rounded-sm transition-colors duration-200"
            >
              Vegan &amp; Gluten-Free Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
