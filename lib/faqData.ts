export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for inbound traveler FAQs rendered visibly in FaqSection
 * and embedded as FAQPage structured data in FaqJsonLd.
 */
export const VISITOR_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'How do I get to Mitsukabose from Osaka Itami Airport (ITM) or Umeda?',
    answer:
      'From Osaka Itami Airport (ITM), take the Osaka Monorail 1 stop (about 3 minutes) to Hotarugaike Station. Walk 1 minute from the East Exit to the 2nd floor of the Airport Center Building. From Osaka-Umeda Station, take the Hankyu Takarazuka Line Express about 15 minutes to Hotarugaike Station.',
  },
  {
    question: 'Do you offer vegan, vegetarian, or gluten-free options?',
    answer:
      'Yes. Our dinner Vegan Tantanmen uses a 100% plant-based broth of shiitake mushrooms, kombu, soy milk, and Akishika sake kasu. Vegetable Miso Ramen (lunch and dinner) is also vegan-friendly and available with gluten-free noodles upon request. We also pour gluten-free rice-koji craft beers from Orizé Brewing.',
  },
  {
    question: 'Do I need a reservation before visiting?',
    answer:
      'No reservation is needed. Mitsukabose operates on a walk-in basis during all service hours, making it easy to stop by before or after a flight at Itami Airport.',
  },
  {
    question: 'What are your opening hours and closed days?',
    answer:
      'We are open Wednesday through Saturday from 11:30 to 24:00 (last order 23:30) and Sunday (and holidays) from 11:30 to 22:00 (last order 21:30). We are closed every Monday and Tuesday.',
  },
  {
    question: 'What payment methods are accepted?',
    answer:
      'We accept cash (JPY), major credit cards, Japanese transit IC cards (such as ICOCA, Suica, and PASMO), and QR code payments.',
  },
  {
    question: 'Is there an English menu, and are children welcome?',
    answer:
      'Yes. Full English menus with detailed ingredient and allergen labels are available both online and in the restaurant. Families are welcome, and we offer mild Kids Ramen bowls for children.',
  },
];
