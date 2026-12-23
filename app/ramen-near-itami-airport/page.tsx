import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import {
  DishFeature,
  GuideCta,
  GuideFaq,
  GuideHeader,
  GuideSection,
} from '@/components/guide/GuideBlocks';
import { getMenuItemById } from '@/domain/services/dataService';
import { AIRPORT_FAQS } from '@/lib/faqData';
import { buildPageMetadata } from '@/lib/seo';

const PATH = '/ramen-near-itami-airport';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'Ramen near Itami Airport (ITM), 1 Stop Away | Mitsukabose',
  description:
    'Miso ramen 3 minutes from Osaka Itami Airport: ride the Osaka Monorail 1 stop to Hotarugaike and walk 1 minute. Walk-in only, open until midnight Wed–Sat.',
  path: PATH,
  image: {
    url: '/images/menu/white-miso.jpg',
    width: 1200,
    height: 799,
    alt: 'White Miso Ramen at Mitsukabose, one monorail stop from Osaka Itami Airport',
  },
});

const linkClass = 'text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4';

const STEPS = [
  {
    title: 'Head to Osaka Airport Station',
    body: 'From the terminal, follow the signs for the Osaka Monorail to Osaka Airport Station. You can pay the fare with an IC card such as ICOCA or Suica, or buy a ticket at the machine.',
  },
  {
    title: 'Ride 1 stop to Hotarugaike (about 3 min)',
    body: 'Osaka Airport is the end of the line, so every train stops at Hotarugaike next. Get off at the first stop.',
  },
  {
    title: 'Take the East Exit and walk 1 minute',
    body: 'Leave Hotarugaike Station by the East Exit. We are on the 2nd floor of the Airport Center Building, right by the station. Come up the stairs to our entrance.',
  },
];

export default function RamenNearItamiAirportPage() {
  const whiteMiso = getMenuItemById('white-miso');

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Ramen near Itami Airport', path: PATH },
        ]}
      />
      <DecorativeBackground />
      <div className="relative z-10">
        <GuideHeader
          eyebrow="Airport guide"
          title="Ramen near Osaka Itami Airport"
          jaLabel="伊丹空港からひと駅"
          lead={
            <p>
              Mitsukabose is <strong className="font-medium text-foreground">one stop</strong> from
              Osaka Itami Airport (ITM): about 3 minutes on the Osaka Monorail to Hotarugaike
              Station, then a 1-minute walk. We serve fermented miso ramen, vegan ramen, Osaka craft
              beer, and sake. No reservation is needed, and we are open until midnight Wednesday to
              Saturday.
            </p>
          }
        />

        <div className="max-w-5xl mx-auto px-4 pb-24">
          <GuideSection id="route" title="From the Airport in 3 Steps">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_minmax(0,320px)] gap-10 items-start">
              <ol className="space-y-6">
                {STEPS.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex gap-4 bg-background-soft/60 backdrop-blur-sm rounded-md border border-kasshoku/10 p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="flex-none w-9 h-9 rounded-full bg-shibu-aka text-washi font-serif text-lg flex items-center justify-center"
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl text-foreground mb-1">{step.title}</h3>
                      <p className="text-foreground-soft font-light leading-relaxed">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <figure>
                <div className="relative w-full aspect-[647/1200] max-h-[560px] rounded-md overflow-hidden shadow-cinematic border border-kasshoku/10">
                  <Image
                    src="/images/access/store-front.jpg"
                    alt="Staircase entrance to Mitsukabose on the 2nd floor of the Airport Center Building, Hotarugaike"
                    fill
                    className="object-cover object-bottom"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
                <figcaption className="text-xs text-muted mt-2 text-center">
                  Our entrance on the 2nd floor of the Airport Center Building
                </figcaption>
              </figure>
            </div>
          </GuideSection>

          <GuideSection id="timing" title="Fitting Ramen Around Your Flight">
            <ul className="max-w-3xl mx-auto space-y-4 text-foreground-soft font-light leading-relaxed list-disc pl-5">
              <li>
                <strong className="font-medium text-foreground">Hours:</strong> Wednesday to
                Saturday 11:30–24:00 (last order 23:30); Sunday and holidays 11:30–22:00 (last order
                21:30). Closed Mondays and Tuesdays.
              </li>
              <li>
                <strong className="font-medium text-foreground">Walk-in only:</strong> no booking is
                needed, so you can come straight from arrivals or stop by before check-in.
              </li>
              <li>
                <strong className="font-medium text-foreground">Bring your suitcase:</strong> there
                is space to keep your luggage while you eat, so you can come straight from your flight.
              </li>
              <li>
                <strong className="font-medium text-foreground">How much time?</strong> The ride is
                about 3 minutes each way. Add time to walk to the platform and wait for a train, plus
                your meal, and always check your airline&apos;s check-in deadline.
              </li>
              <li>
                <strong className="font-medium text-foreground">Heading into the city?</strong>{' '}
                Hotarugaike is also on the Hankyu Takarazuka Line, about 15 minutes to Osaka-Umeda by
                express. The monorail continues to Senri-Chuo and Expo &apos;70 Commemorative Park.
              </li>
            </ul>
          </GuideSection>

          <GuideSection
            id="what-to-order"
            title="What to Order"
            intro={
              <p>
                New to miso ramen? Start with the bowl that started it all. Vegan or gluten-free?
                See our{' '}
                <Link href="/vegan-ramen-osaka" className={linkClass}>
                  vegan ramen guide
                </Link>
                .
              </p>
            }
          >
            {whiteMiso && (
              <DishFeature item={whiteMiso} priceKeys={['normal', 'special', 'kids']}>
                <p>
                  The very first ramen created at Mitsukabose: a smooth white-miso broth with the
                  gentle aroma of Japanese dashi, topped with chashu pork and house-made chicken
                  meatballs. Mild enough for children, with a kids size available.
                </p>
                <p>
                  Pair it with Osaka craft beer from Minoh Beer or organic Akishika sake. See every
                  bowl and drink on the{' '}
                  <Link href="/menu" className={linkClass}>
                    full menu
                  </Link>
                  .
                </p>
              </DishFeature>
            )}
          </GuideSection>

          <GuideFaq items={AIRPORT_FAQS} />

          <GuideCta
            links={[
              { href: '/access', label: 'Access & hours' },
              { href: '/menu', label: 'See the full menu' },
              { href: '/miso-ramen-osaka', label: 'Miso ramen in Osaka' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
