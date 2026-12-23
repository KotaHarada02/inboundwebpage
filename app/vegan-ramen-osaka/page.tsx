import type { Metadata } from 'next';
import Link from 'next/link';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import {
  DishFeature,
  DishRow,
  GuideCta,
  GuideFaq,
  GuideHeader,
  GuideSection,
} from '@/components/guide/GuideBlocks';
import { getMenuItemById, getMenuItemsByIds } from '@/domain/services/dataService';
import { VEGAN_FAQS } from '@/lib/faqData';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/vegan-ramen-osaka';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'Vegan Ramen in Osaka — Gluten-Free Options | Mitsukabose',
  description:
    'Plant-based miso ramen in Osaka: Vegan Tantanmen with shiitake-kombu broth and Vegetable Miso Ramen with gluten-free noodles, 1 stop from Itami Airport (ITM).',
  path: PATH,
  image: {
    url: '/images/menu/vegan-tantanmen.jpg',
    width: 1200,
    height: 799,
    alt: 'Vegan Tantanmen with plant-based meat miso at Mitsukabose, Osaka',
  },
});

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function VeganRamenOsakaPage() {
  const tantanmen = getMenuItemById('vegan-tantanmen');
  const vegiMiso = getMenuItemById('vegi-miso');
  const veganSides = getMenuItemsByIds([
    'local-pickles',
    'fermented-fries',
    'sunset-fermented-veg',
    'shiro-gohan',
  ]);
  const glutenFreeBeers = getMenuItemsByIds([
    'orize-malt-pale-ale',
    'japanese-white-no9-barrel',
    'parallel-ipa',
    'black-head-ipa',
    'oryzae-golden-ale',
  ]);

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Vegan Ramen in Osaka', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Plant-based guide"
          title="Vegan Ramen in Osaka"
          jaLabel="ヴィーガンラーメン"
          lead={
            <p>
              Mitsukabose serves two fully plant-based ramen bowls: the{' '}
              <strong className="font-medium text-foreground">Vegan Tantanmen</strong> (dinner) and
              the <strong className="font-medium text-foreground">Vegetable Miso Ramen</strong>{' '}
              (lunch and dinner), which can also be made with gluten-free noodles. We are 1 minute
              from Hotarugaike Station, one monorail stop from Osaka Itami Airport (ITM).
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="bowls"
            title="Our Vegan Ramen"
            intro={
              <p>
                Both broths are made without any animal products or fish. Instead of pork or
                seafood stock, umami comes from miso, mushrooms, seaweed, and slow-cooked
                vegetables.
              </p>
            }
          >
            <div className="space-y-8">
              {tantanmen && (
                <DishFeature item={tantanmen} title="Vegan Tantanmen" priceKeys={['vegan']}>
                  <p>
                    A sesame-chili tantanmen built on a shiitake mushroom and kombu seaweed broth,
                    made creamy with soy milk and sake kasu (sake lees) from the Akishika Sake
                    Brewery. Kāchan Miso, a home-style miso from Toyono Town in northern Osaka,
                    adds richness.
                  </p>
                  <p>
                    It is topped with a plant-based &ldquo;meat miso&rdquo; made from pea protein,
                    tofu, green onions, bamboo shoots, and peanuts, and served with rice noodles.
                  </p>
                </DishFeature>
              )}
              {vegiMiso && (
                <DishFeature item={vegiMiso}>
                  <p>
                    A velvety white-miso potage slow-simmered from potatoes, corn, edamame, and
                    other vegetables, topped with seasonal vegetables. It comes with medium-thin
                    whole wheat noodles as standard.
                  </p>
                  <p>
                    <strong className="font-medium text-foreground">Gluten-free?</strong> Ask for
                    gluten-free noodles when you order.
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {veganSides.length > 0 && (
            <GuideSection
              id="sides"
              title="Vegan Sides & Small Plates"
              intro={<p>Round out your bowl with fermented vegetables and rice.</p>}
            >
              <ul className="max-w-3xl mx-auto divide-y divide-kasshoku/10 border-y border-kasshoku/10">
                {veganSides.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          {glutenFreeBeers.length > 0 && (
            <GuideSection
              id="gluten-free-beer"
              title="Gluten-Free Craft Beer"
              intro={
                <p>
                  Orizé Brewing makes beer from rice koji instead of barley malt, so it is free of
                  gluten. We pour these alongside Minoh Beer and Akishika sake. See all pairings on
                  our{' '}
                  <Link href="/food-and-drinks" className={linkClass}>
                    Food &amp; Drinks page
                  </Link>
                  .
                </p>
              }
            >
              <ul className="max-w-3xl mx-auto divide-y divide-kasshoku/10 border-y border-kasshoku/10">
                {glutenFreeBeers.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          <GuideSection id="tips" title="Good to Know">
            <ul className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed list-disc pl-5">
              <li>
                <strong className="font-medium text-foreground">Timing:</strong> the Vegan
                Tantanmen is dinner-only (17:30–22:00). For a vegan lunch (11:30–14:30), order the
                Vegetable Miso Ramen.
              </li>
              <li>
                <strong className="font-medium text-foreground">Allergies:</strong> the tantanmen
                contains soy and peanuts. Our kitchen also prepares meat, seafood, egg, dairy, and
                wheat, so please tell our staff about any allergies.
              </li>
              <li>
                <strong className="font-medium text-foreground">English menu:</strong> every dish
                on our{' '}
                <Link href="/menu" className={linkClass}>
                  online menu
                </Link>{' '}
                lists its ingredients and allergens, with vegan and gluten-free tags.
              </li>
              <li>
                <strong className="font-medium text-foreground">Getting here:</strong> see our{' '}
                <Link href="/ramen-near-itami-airport" className={linkClass}>
                  guide from Itami Airport
                </Link>{' '}
                or{' '}
                <Link href="/access" className={linkClass}>
                  access &amp; hours
                </Link>
                .
              </li>
            </ul>
          </GuideSection>

          <GuideFaq items={VEGAN_FAQS} />

          <GuideCta
            links={[
              { href: '/menu', label: 'See the full menu' },
              { href: '/miso-ramen-osaka', label: 'Miso ramen in Osaka' },
              { href: '/access', label: 'Access & hours' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
