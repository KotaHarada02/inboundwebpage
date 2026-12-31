import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3276.4277464384927!2d135.44954909999998!3d34.7951789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000f077fa0f081f%3A0x41a2ef4a75848277!2z55m66YW144Go5ZGz5ZmM44Go6bq6IOOBv-OBpOOBi-WdiuS4uw!5e0!3m2!1sja!2sjp!4v1757148904874!5m2!1sja!2sjp';

const ITAMI_STEPS = [
  'Take the Osaka Monorail 1 stop (3 min) from Osaka Airport Station to Hotarugaike Station.',
  'Exit via the East Exit and walk 1 minute to the Airport Center Building.',
  'Go up the stairs to our entrance on the 2nd floor.',
];

export default function AccessClient() {
  return (
    <div className="min-h-screen bg-background">
      {/* Editorial Header */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 pb-10 border-b border-kasshoku/10">
        <h1 className="font-serif text-4xl md:text-5xl font-light text-foreground tracking-wide">
          <span className="block font-sans text-xs tracking-[0.2em] text-muted mb-2 font-normal">
            アクセス · Hotarugaike, Osaka
          </span>
          Access &amp; Hours
        </h1>
        <p className="mt-4 max-w-2xl text-base md:text-lg text-foreground-soft font-light leading-relaxed">
          1 minute from Hotarugaike Station East Exit — one monorail stop (3 min) from Osaka Itami
          Airport (ITM) and 15 minutes from Osaka-Umeda.
        </p>
        <p className="mt-4 text-xs sm:text-sm text-muted font-light">
          Walk-in only (no reservations) · Suitcases welcome · Cards, IC &amp; cash accepted
        </p>
      </header>

      {/* Routes & Entrance Photo */}
      <section aria-labelledby="routes-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-kasshoku/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 space-y-8">
            <div>
              <h2 id="routes-heading" className="font-serif text-2xl md:text-3xl font-light text-foreground">
                From Osaka Itami Airport (ITM) — ~4 min
              </h2>
              <ol className="mt-5 space-y-3 text-sm md:text-base text-foreground-soft font-light leading-relaxed">
                {ITAMI_STEPS.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="text-shibu-aka font-normal tabular-nums flex-none">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <Link
                href="/ramen-near-itami-airport"
                className="inline-block mt-4 text-sm text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors"
              >
                Detailed airport stopover guide
              </Link>
            </div>

            <div className="pt-8 border-t border-kasshoku/10">
              <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground">
                From Osaka-Umeda — ~16 min
              </h2>
              <p className="mt-3 text-sm md:text-base text-foreground-soft font-light leading-relaxed">
                Ride the Hankyu Takarazuka Line (Express) about 15 minutes to Hotarugaike Station,
                then walk 1 minute from the East Exit to the 2nd floor of the Airport Center
                Building.
              </p>
            </div>
          </div>

          <figure className="md:col-span-5">
            <div className="max-w-[320px] mx-auto md:ml-auto md:mr-0">
              <div className="relative w-full aspect-[647/1200] rounded-sm overflow-hidden border border-kasshoku/12 bg-background-soft">
                <Image
                  src="/images/access/store-front.jpg"
                  alt="Staircase entrance to Mitsukabose on the 2nd floor of the Airport Center Building, Hotarugaike"
                  fill
                  sizes="(max-width: 768px) 320px, 320px"
                  priority
                  className="object-cover object-bottom"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-muted font-light">
                2nd-floor staircase entrance, Airport Center Building
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Hours, Address & Map */}
      <section aria-labelledby="visit-details-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-4">
        <h2 id="visit-details-heading" className="sr-only">
          Hours, address, phone, and map
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-sm border border-kasshoku/12 bg-background-soft/45 divide-y divide-kasshoku/10 flex flex-col justify-between">
            <div className="p-6 flex items-start gap-4">
              <Clock className="w-5 h-5 text-shibu-aka flex-none mt-0.5" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-lg font-light text-foreground">Business Hours</h3>
                <dl className="mt-2 space-y-1.5 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-foreground-soft font-light">Wed–Sat &amp; Holidays</dt>
                    <dd className="text-foreground font-light tabular-nums">
                      11:30–24:00 <span className="text-muted text-xs">(LO 23:30)</span>
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-foreground-soft font-light">Sunday</dt>
                    <dd className="text-foreground font-light tabular-nums">
                      11:30–22:00 <span className="text-muted text-xs">(LO 21:30)</span>
                    </dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs text-muted font-light">Closed Monday &amp; Tuesday</p>
              </div>
            </div>

            <div className="p-6 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-shibu-aka flex-none mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-light text-foreground">Address</h3>
                <p className="mt-1 text-sm text-foreground-soft font-light leading-relaxed">
                  {siteConfig.contact.address}
                </p>
                <p className="mt-1.5 text-xs text-muted font-light leading-relaxed">
                  {siteConfig.contact.addressJa}
                </p>
                <a
                  href={siteConfig.links.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-shibu-aka hover:bg-shibu-aka-deep text-washi text-xs tracking-[0.16em] uppercase font-light rounded-sm transition-colors duration-200"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="p-6 flex items-start gap-4">
              <Phone className="w-5 h-5 text-shibu-aka flex-none mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-light text-foreground">Phone</h3>
                <a
                  href={`tel:${siteConfig.telephone.replace(/[^+\d]/g, '')}`}
                  className="inline-block mt-1 text-sm text-foreground-soft hover:text-shibu-aka underline underline-offset-4 transition-colors tabular-nums"
                >
                  {siteConfig.telephone}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative h-[360px] lg:h-auto lg:min-h-[420px] rounded-sm overflow-hidden border border-kasshoku/12 bg-background-soft">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mitsukabose location on Google Maps"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
