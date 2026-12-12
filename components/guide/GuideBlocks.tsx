import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { MenuItem } from '@/domain/types';
import type { FaqItem } from '@/lib/faqData';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { formatAvailability, formatYenAmount } from '@/lib/menuFormat';
import { siteConfig } from '@/lib/siteConfig';

/**
 * Server-rendered building blocks for search-intent guide pages
 * (/vegan-ramen-osaka, /ramen-near-itami-airport). No client JS or entrance
 * animations, so every word is in the initial HTML for crawlers and LCP.
 */

export function GuideHeader({
  eyebrow,
  title,
  jaLabel,
  lead,
}: {
  eyebrow: string;
  title: string;
  jaLabel: string;
  lead: ReactNode;
}) {
  return (
    <header className="relative z-10 pt-20 pb-12 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs tracking-[0.5em] text-kohaku uppercase mb-3">{eyebrow}</p>
        <h1 className="font-serif text-4xl md:text-6xl font-light text-foreground mb-3 tracking-wide text-balance">
          {title}
        </h1>
        <p className="font-serif text-sm tracking-[0.3em] text-muted mb-8">{jaLabel}</p>
        <div className="text-base md:text-lg text-foreground-soft font-light leading-relaxed text-left md:text-center">
          {lead}
        </div>
      </div>
    </header>
  );
}

export function GuideSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mb-20">
      <div className="text-center mb-10">
        <h2
          id={`${id}-heading`}
          className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
        >
          {title}
        </h2>
        <div className="flex items-center justify-center gap-3 mt-5" aria-hidden="true">
          <div className="w-12 h-px bg-kasshoku/30" />
          <div className="w-1.5 h-1.5 bg-shibu-aka rounded-full" />
          <div className="w-12 h-px bg-kasshoku/30" />
        </div>
        {intro && (
          <div className="mt-6 max-w-2xl mx-auto text-foreground-soft font-light leading-relaxed">
            {intro}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}

function priceLines(item: MenuItem, priceKeys?: string[]): Array<{ label: string; price: number }> {
  if (typeof item.priceYen === 'number') return [{ label: '', price: item.priceYen }];
  const entries = Object.entries(item.priceYen).filter(
    ([key, price]) => typeof price === 'number' && (!priceKeys || priceKeys.includes(key))
  );
  const labelMap: Record<string, string> = { normal: 'regular' };
  return entries.map(([label, price]) => ({ label: labelMap[label] ?? label, price }));
}

/** Large feature card for a signature dish, driven by menu data so prices stay in sync. */
export function DishFeature({
  item,
  title,
  priceKeys,
  children,
}: {
  item: MenuItem;
  /** Display name override (e.g. "Vegan Tantanmen" for the menu's "Tantanmen"). */
  title?: string;
  /** Only show these price variants (keys of priceYen). */
  priceKeys?: string[];
  children?: ReactNode;
}) {
  const prices = priceLines(item, priceKeys);
  const name = title ?? item.name;

  return (
    <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-background-soft/60 backdrop-blur-sm rounded-md border border-kasshoku/10 p-5 md:p-8">
      <div className="relative w-full aspect-[3/2] rounded-sm overflow-hidden shadow-cinematic">
        <Image
          src={item.imageUrl}
          alt={`${name} at Mitsukabose, Hotarugaike, Osaka`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 480px"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-2">{name}</h3>
        <dl className="text-sm text-foreground-soft space-y-1 mb-4">
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-foreground">Price:</dt>
            <dd className="tabular-nums">
              {prices
                .map((p) => (p.label ? `${formatYenAmount(p.price)} (${p.label})` : formatYenAmount(p.price)))
                .join(' / ')}
            </dd>
          </div>
          {item.availableAt && item.availableAt.length > 0 && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-foreground">Served:</dt>
              <dd>{formatAvailability(item.availableAt)}</dd>
            </div>
          )}
          {item.allergies.length > 0 && (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-foreground">Contains:</dt>
              <dd>{item.allergies.join(', ')}</dd>
            </div>
          )}
        </dl>
        <div className="text-foreground-soft font-light leading-relaxed space-y-3">{children}</div>
      </div>
    </article>
  );
}

/** Compact list row for side dishes and drinks. */
export function DishRow({ item, note }: { item: MenuItem; note?: string }) {
  const prices = priceLines(item);
  const priceText =
    prices.length === 1
      ? formatYenAmount(prices[0].price)
      : `from ${formatYenAmount(Math.min(...prices.map((p) => p.price)))}`;

  return (
    <li className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
      <div className="min-w-0">
        <p className="font-serif text-lg text-foreground">{item.name}</p>
        <p className="text-sm text-foreground-soft font-light leading-relaxed">
          {note ?? item.description.split('\n')[0]}
        </p>
        {item.availableAt && item.availableAt.length > 0 && (
          <p className="text-xs text-muted mt-1">{formatAvailability(item.availableAt)}</p>
        )}
      </div>
      <p className="text-sm text-foreground tabular-nums flex-none">{priceText}</p>
    </li>
  );
}

export function GuideFaq({ items }: { items: ReadonlyArray<FaqItem> }) {
  return (
    <section aria-labelledby="guide-faq-heading" className="mb-20">
      <FaqJsonLd items={items} />
      <h2
        id="guide-faq-heading"
        className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide text-center mb-10"
      >
        Frequently Asked Questions
      </h2>
      <div className="divide-y divide-kasshoku/10 border-y border-kasshoku/10">
        {items.map((item, idx) => (
          <details key={item.question} open={idx === 0} className="group py-5">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-serif text-base md:text-lg font-light text-foreground hover:text-shibu-aka transition-colors">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="text-kohaku text-xl leading-none transition-transform duration-200 group-open:rotate-45 select-none flex-none"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm md:text-base text-foreground-soft font-light leading-relaxed pr-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Closing call-to-action with internal links to the core pages. */
export function GuideCta({ links }: { links: Array<{ href: string; label: string }> }) {
  return (
    <section className="text-center bg-background-soft/60 rounded-md border border-kasshoku/10 px-6 py-10">
      <p className="font-serif text-2xl text-foreground mb-2">Plan your visit</p>
      <p className="text-sm text-foreground-soft mb-6">
        {siteConfig.contact.nearestStation}. Walk-in only — no reservation needed.
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex justify-center px-5 py-2.5 border border-shibu-aka text-shibu-aka text-sm tracking-widest uppercase rounded-sm hover:bg-shibu-aka hover:text-washi transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={siteConfig.links.map}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex justify-center px-5 py-2.5 bg-shibu-aka text-washi text-sm tracking-widest uppercase rounded-sm hover:bg-shibu-aka-deep transition-colors"
        >
          Open in Google Maps
        </Link>
      </div>
    </section>
  );
}
