import { VISITOR_FAQS } from '@/lib/faqData';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';

export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="pt-16 pb-4 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <FaqJsonLd />
      <h2
        id="faq-heading"
        className="font-serif text-3xl md:text-4xl font-light text-foreground tracking-wide mb-8"
      >
        Common Questions
      </h2>

      <div className="divide-y divide-kasshoku/12 border-y border-kasshoku/12">
        {VISITOR_FAQS.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-serif text-base md:text-lg font-light text-foreground hover:text-shibu-aka transition-colors [&::-webkit-details-marker]:hidden">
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
