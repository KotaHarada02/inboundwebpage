import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function EventsClient() {
  return (
    <div className="min-h-screen bg-background">
      {/* Photographic Hero Banner */}
      <section aria-label="Events hero" className="relative w-full bg-kasshoku-deep">
        <div className="relative w-full min-h-[38vh] md:min-h-[44vh] flex items-end overflow-hidden bg-kasshoku-deep">
          <div className="absolute inset-0">
            <Image
              src="/images/food-and-drinks/mitsukabose-food.jpg"
              alt="Mitsukabose dining room featuring the arched window, paper lanterns, and wooden tables"
              fill
              sizes="100vw"
              priority
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1F1A14]/92 via-[#1F1A14]/55 to-[#1F1A14]/22 md:bg-gradient-to-r md:from-[#1F1A14]/70 md:via-[#1F1A14]/25 md:to-transparent"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#1F1A14]/88 via-[#1F1A14]/25 to-transparent"
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-10 md:pb-12">
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-washi leading-[1.12] tracking-wide">
              <span className="block font-sans text-xs sm:text-sm tracking-[0.22em] text-kohaku-soft mb-3 font-normal">
                Events &amp; Perks · ご来店特典
              </span>
              Website Visitor Gift &amp; Community
            </h1>
            <p className="mt-3 text-base md:text-lg text-washi/85 font-light leading-relaxed max-w-xl">
              Mention our website when you dine with us in Hotarugaike to receive a complimentary
              Mitsukabose sticker.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Website Visitor Gift */}
          <article className="rounded-sm border border-kasshoku/12 bg-background-soft/45 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-2xl font-light text-foreground">
                Website Visitor Gift
              </h2>
              <p className="mt-1 text-sm text-shibu-aka font-normal">
                Free Mitsukabose Sticker
              </p>
              <p className="mt-4 text-sm text-foreground-soft font-light leading-relaxed">
                Mention that you visited our website when you come in, and we&apos;ll give you a
                complimentary Mitsukabose sticker as a thank-you.
              </p>

              <ol className="mt-6 space-y-2.5 text-sm text-foreground-soft font-light border-t border-kasshoku/10 pt-5">
                <li className="flex gap-3">
                  <span className="text-foreground tabular-nums flex-none">1.</span>
                  <span>Dine in at our Hotarugaike restaurant</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-foreground tabular-nums flex-none">2.</span>
                  <span>Tell our staff &ldquo;I saw your website&rdquo;</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-foreground tabular-nums flex-none">3.</span>
                  <span>Receive your complimentary Mitsukabose sticker</span>
                </li>
              </ol>
            </div>
          </article>

          {/* Community Feedback (optional, no review incentive) */}
          <article className="rounded-sm border border-kasshoku/12 bg-background-soft/45 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-2xl font-light text-foreground">
                Share Your Experience
              </h2>
              <p className="mt-1 text-sm text-shibu-aka font-normal">
                Optional Community Feedback
              </p>
              <p className="mt-4 text-sm text-foreground-soft font-light leading-relaxed">
                Your honest feedback helps fellow travelers discover our fermented miso bowls, vegan
                ramen, and local Osaka brews. Sharing a review or photo is completely optional and
                always appreciated.
              </p>

              <div className="mt-6 space-y-3 text-sm border-t border-kasshoku/10 pt-5">
                <a
                  href={siteConfig.links.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4 transition-colors"
                >
                  Share a review on Google Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <div>
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground-soft hover:text-shibu-aka underline underline-offset-4 transition-colors"
                  >
                    Tag @mitsukabose.official on Instagram
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Fine print & CTAs */}
        <div className="mt-10 pt-6 border-t border-kasshoku/12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <ul className="text-xs text-muted font-light space-y-1">
            <li>One sticker per guest per visit, while supplies last.</li>
            <li>
              Valid for dine-in guests only; no review or social post is required to receive a
              sticker.
            </li>
            <li>Subject to change or end without prior notice.</li>
          </ul>
          <div className="flex flex-wrap gap-3 flex-none">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center px-6 py-3 bg-shibu-aka hover:bg-shibu-aka-deep text-washi text-xs sm:text-sm tracking-[0.16em] uppercase font-light rounded-sm transition-colors duration-200"
            >
              View Menu
            </Link>
            <Link
              href="/access"
              className="inline-flex items-center justify-center px-6 py-3 border border-kasshoku/30 hover:border-shibu-aka text-foreground hover:text-shibu-aka text-xs sm:text-sm tracking-[0.16em] uppercase font-light rounded-sm transition-colors duration-200"
            >
              Directions &amp; Hours
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
