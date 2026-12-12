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

/** FAQ for the /vegan-ramen-osaka guide page (visible list + FAQPage JSON-LD). */
export const VEGAN_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'Is the Vegan Tantanmen completely plant-based?',
    answer:
      'Yes. The broth is made without any animal products or fish: shiitake mushrooms and kombu seaweed form the base, finished with soy milk, Akishika sake kasu (sake lees), and Kāchan Miso from Toyono Town. The "meat miso" topping is made from pea protein, and the bowl is served with rice noodles. It contains soy and peanuts.',
  },
  {
    question: 'Can I eat vegan ramen at Mitsukabose for lunch?',
    answer:
      'Yes. Vegetable Miso Ramen is served at both lunch (11:30–14:30) and dinner (17:30–22:00). The Vegan Tantanmen is a dinner-only dish (17:30–22:00).',
  },
  {
    question: 'Do you have gluten-free ramen?',
    answer:
      'Vegetable Miso Ramen can be ordered with gluten-free noodles instead of the standard whole wheat noodles. We also pour gluten-free craft beers from Orizé Brewing, brewed with rice koji instead of barley malt.',
  },
  {
    question: 'I have a severe allergy. Is that okay?',
    answer:
      'Our kitchen also prepares pork, chicken, seafood, egg, dairy, and wheat, so we cannot rule out cross-contact. Please tell our staff about any allergies before ordering so we can advise you.',
  },
];

/** FAQ for the /ramen-near-itami-airport guide page (visible list + FAQPage JSON-LD). */
export const AIRPORT_FAQS: ReadonlyArray<FaqItem> = [
  {
    question: 'How far is Mitsukabose from Osaka Itami Airport (ITM)?',
    answer:
      'One stop on the Osaka Monorail. Ride from Osaka Airport Station to Hotarugaike Station (about 3 minutes), then walk 1 minute from the East Exit to the 2nd floor of the Airport Center Building.',
  },
  {
    question: 'Can I bring my suitcase?',
    answer:
      'Yes. There is space to keep your suitcase and luggage while you eat, so you can come straight from the airport or stop by on your way to a flight.',
  },
  {
    question: 'Do I need a reservation?',
    answer:
      'No. Mitsukabose is walk-in only, so you can drop by whenever your flight schedule allows during opening hours.',
  },
  {
    question: 'How late are you open?',
    answer:
      'Wednesday to Saturday until 24:00 (last order 23:30), and Sunday and holidays until 22:00 (last order 21:30). We are closed on Mondays and Tuesdays.',
  },
  {
    question: 'Can I pay by card or IC card?',
    answer:
      'Yes. We accept cash (JPY), major credit cards, transit IC cards such as ICOCA, Suica, and PASMO, and QR code payments.',
  },
  {
    question: 'Is there an English menu?',
    answer:
      'Yes. Our full English menu lists ingredients, allergens, and vegan or gluten-free options, both online and in the restaurant.',
  },
];
