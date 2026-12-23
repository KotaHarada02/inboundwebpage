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
  LanguageBar,
} from '@/components/guide/GuideBlocks';
import { getMenuItemById, getMenuItemsByIds } from '@/domain/services/dataService';
import { MISO_RAMEN_OSAKA_FAQS } from '@/lib/faqData';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/miso-ramen-osaka';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'Miso Ramen in Osaka — Fermented Craft Bowls | Mitsukabose',
  description:
    'Discover authentic fermented miso ramen in Osaka at Mitsukabose: white miso, aged red miso, spicy miso, Toyono Kaachan Miso & vegan bowls — 15 min from Umeda, 1 stop from Itami Airport.',
  path: PATH,
  keywords: [
    'miso ramen Osaka',
    'Osaka miso ramen',
    'best miso ramen Osaka',
    'Osaka ramen',
    'fermented miso ramen',
    'Mitsukabose',
    'Hotarugaike ramen',
    'Itami Airport ramen',
  ],
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: 'White Miso Ramen at Mitsukabose, a miso ramen specialty shop in Osaka',
  },
});

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

export default function MisoRamenOsakaPage() {
  const whiteMiso = getMenuItemById('white-miso');
  const redMiso = getMenuItemById('red-miso');
  const toyono = getMenuItemById('toyono-ramen');
  const moreBowls = getMenuItemsByIds([
    'spicy-miso',
    'tsukemen-ver8',
    'hokkaido-miso-corn',
    'vegi-miso',
    'vegan-tantanmen',
  ]);
  const pairings = getMenuItemsByIds([
    'pale-ale',
    'weizen',
    'orize-malt-pale-ale',
    'akishika-tasting',
  ]);

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Miso Ramen in Osaka', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <LanguageBar current="en" />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Osaka ramen guide"
          title="Miso Ramen in Osaka"
          jaLabel="大阪の味噌ラーメン専門店"
          lead={
            <p>
              Osaka is famous for shoyu and tonkotsu bowls, but{' '}
              <strong className="font-medium text-foreground">Mitsukabose (みつか坊主)</strong> is
              dedicated to <strong className="font-medium text-foreground">fermented miso ramen</strong>.
              Just 15 minutes from Osaka-Umeda on the Hankyu Line — and one monorail stop from Osaka
              Itami Airport (ITM) — we pair regional Japanese miso with local Osaka craft beer and
              organic sake.
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection
            id="signature-bowls"
            title="Signature Miso Ramen Bowls"
            intro={
              <p>
                Every broth starts with real fermented miso — from gentle Kansai-style white miso to
                deeply aged red miso and handcrafted local miso from Toyono Town in northern Osaka.
              </p>
            }
          >
            <div className="space-y-8">
              {whiteMiso && (
                <DishFeature item={whiteMiso} priceKeys={['normal', '+egg', 'special', 'kids']}>
                  <p>
                    Our original bowl and the best introduction to Osaka-style miso ramen. Smooth
                    white miso is layered with aromatic Japanese dashi, pork chashu, house-made
                    chicken meatballs (tsukune), and sweet onions for a warming, balanced finish.
                  </p>
                </DishFeature>
              )}
              {redMiso && (
                <DishFeature item={redMiso} priceKeys={['normal', '+egg', 'special']}>
                  <p>
                    A bold dinner-only blend of aged red misos packed with deep, savory umami. Paired
                    with medium-thick noodles, melt-in-your-mouth pork chashu, and handmade chicken
                    meatballs.
                  </p>
                </DishFeature>
              )}
              {toyono && (
                <DishFeature
                  item={toyono}
                  priceKeys={['normal', 'asari clams', 'asari clams & butter']}
                >
                  <p>
                    Built on <em>Kaachan Miso</em>, handcrafted in Toyono Town right here in northern
                    Osaka. Order it with asari clams and butter for a rich coastal-meets-mountain
                    depth you will not find anywhere else in Osaka.
                  </p>
                </DishFeature>
              )}
            </div>
          </GuideSection>

          {moreBowls.length > 0 && (
            <GuideSection
              id="more-miso"
              title="Spicy, Tsukemen & Plant-Based Miso"
              intro={
                <p>
                  Beyond our classic white and red broths, we also serve spicy miso, thick dipping
                  noodles, Hokkaido-style butter corn, and dedicated{' '}
                  <Link href="/vegan-ramen-osaka" className={linkClass}>
                    vegan and gluten-free miso ramen
                  </Link>
                  .
                </p>
              }
            >
              <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10 max-w-3xl mx-auto">
                {moreBowls.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          {pairings.length > 0 && (
            <GuideSection
              id="pairings"
              title="Osaka Craft Beer & Organic Sake Pairings"
              intro={
                <p>
                  Miso is a living fermented food — and it shines alongside local fermented drinks:
                  Minoh Beer from neighboring Minoh City, gluten-free rice-koji beers from Orizé
                  Brewing, and naturally farmed junmai sake from Akishika Shuzō in Nose Town.
                </p>
              }
            >
              <ul className="divide-y divide-kasshoku/10 border-y border-kasshoku/10 max-w-3xl mx-auto">
                {pairings.map((item) => (
                  <DishRow key={item.id} item={item} />
                ))}
              </ul>
            </GuideSection>
          )}

          <GuideSection id="getting-here" title="Easy Access from Umeda & Itami Airport">
            <div className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed">
              <p>
                <strong className="font-medium text-foreground">From Osaka-Umeda:</strong> Take the
                Hankyu Takarazuka Line Express (~15 minutes) to Hotarugaike Station, then walk 1
                minute from the East Exit to the 2nd floor of the Airport Center Building.
              </p>
              <p>
                <strong className="font-medium text-foreground">From Itami Airport (ITM):</strong>{' '}
                Take the Osaka Monorail 1 stop (~3 minutes) to Hotarugaike Station. Suitcases are
                welcome — see our{' '}
                <Link href="/ramen-near-itami-airport" className={linkClass}>
                  step-by-step Itami Airport ramen guide
                </Link>
                .
              </p>
              <p>
                <strong className="font-medium text-foreground">Walk-in &amp; Late Hours:</strong>{' '}
                No reservation needed. Open Wed–Sat 11:30–24:00 (L.O. 23:30) and Sun &amp; holidays
                11:30–22:00 (L.O. 21:30). Closed Mon &amp; Tue.
              </p>
            </div>
          </GuideSection>

          <GuideFaq items={MISO_RAMEN_OSAKA_FAQS} />

          <GuideCta
            links={[
              { href: '/menu', label: 'Full Menu' },
              { href: '/vegan-ramen-osaka', label: 'Vegan Ramen Guide' },
              { href: '/ramen-near-itami-airport', label: 'Itami Airport Guide' },
              { href: '/ja', label: '日本語ガイド' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
