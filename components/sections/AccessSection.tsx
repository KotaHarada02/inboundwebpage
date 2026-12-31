import Link from 'next/link';
import { getAccessInfo } from '@/domain/services/dataService';
import { siteConfig } from '@/lib/siteConfig';
import { MapPin, Train, Clock, ExternalLink } from 'lucide-react';

export default function AccessSection() {
  const accessInfo = getAccessInfo();

  return (
    <section
      id="access"
      aria-labelledby="access-heading"
      className="py-16 md:py-24 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2
              id="access-heading"
              className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
            >
              Getting Here &amp; Hours
            </h2>
            <p className="mt-2.5 text-foreground-soft font-light leading-relaxed">
              Walk-in only—no reservation needed. Stop by straight from Itami Airport or Osaka-Umeda.
            </p>
          </div>
          <Link
            href="/ramen-near-itami-airport"
            className="text-sm text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors whitespace-nowrap self-start sm:self-end"
          >
            Step-by-step route from Itami Airport
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Map */}
          <div className="lg:col-span-7 relative h-[360px] lg:h-auto lg:min-h-[420px] rounded-sm overflow-hidden border border-kasshoku/12 bg-background-soft">
            <iframe
              src={accessInfo.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mitsukabose location on Google Maps"
            />
          </div>

          {/* Practical visit details */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-kasshoku/12 rounded-sm bg-background-soft/45 divide-y divide-kasshoku/10">
            <div className="p-6 flex items-start gap-4">
              <Train className="w-5 h-5 text-shibu-aka flex-none mt-0.5" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-light text-foreground">Nearest Station</h3>
                <p className="mt-1 text-foreground-soft font-light">{accessInfo.station}</p>
                <p className="mt-1 text-sm text-muted font-light leading-relaxed">
                  {accessInfo.walkTime} walk · 1 stop (3 min) from Osaka Itami Airport (ITM) via Osaka Monorail, or ~15 min from Osaka-Umeda on the Hankyu Express.
                </p>
              </div>
            </div>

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
                <div className="mt-4 flex flex-wrap gap-4 text-xs">
                  <a
                    href={siteConfig.links.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <Link
                    href="/access"
                    className="text-foreground-soft hover:text-shibu-aka underline underline-offset-4 transition-colors"
                  >
                    See entrance photo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
