'use client';

import Link from 'next/link';
import { VISITOR_FAQS } from '@/lib/faqData';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <FaqJsonLd />
      <div className="text-center mb-12">
        <p className="text-[10px] tracking-[0.5em] text-kohaku uppercase mb-3 font-light">
          Visitor Information
        </p>
        <h2
          id="faq-heading"
          className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide"
        >
          Frequently Asked Questions
        </h2>
        <span className="block text-sm text-muted mt-2 tracking-[0.3em] font-light">
          よくあるご質問
        </span>
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="w-12 h-px bg-kasshoku/30" />
          <div className="w-1.5 h-1.5 bg-shibu-aka rounded-full" />
          <div className="w-12 h-px bg-kasshoku/30" />
        </div>
      </div>

      <div className="divide-y divide-kasshoku/10 border-y border-kasshoku/10">
        {VISITOR_FAQS.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group py-5"
          >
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

      <div className="mt-8 text-center text-sm text-muted font-light">
        Planning a visit? Explore our{' '}
        <Link href="/menu" className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4">
          full menu
        </Link>{' '}
        or check{' '}
        <Link href="/access" className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4">
          directions from Itami Airport (ITM)
        </Link>
        . Guides:{' '}
        <Link href="/miso-ramen-osaka" className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4">
          miso ramen in Osaka
        </Link>{' '}
        ·{' '}
        <Link href="/vegan-ramen-osaka" className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4">
          vegan ramen in Osaka
        </Link>{' '}
        ·{' '}
        <Link href="/ramen-near-itami-airport" className="text-shibu-aka hover:text-shibu-aka-deep underline underline-offset-4">
          ramen near Itami Airport
        </Link>
        .
      </div>
    </section>
  );
}
