import { siteConfig } from '@/lib/siteConfig';

export function RestaurantJsonLd() {
  const restaurant = {
    '@context': 'https://schema.org',
    '@type': ['Restaurant', 'LocalBusiness'],
    '@id': `${siteConfig.url}/#restaurant`,
    name: siteConfig.name,
    alternateName: ['みつか坊主', 'Mitsuka Bose', 'Mitsukabōzu', '発酵と味噌ラーメン みつか坊主'],
    url: siteConfig.url,
    description: siteConfig.description,
    image: [
      `${siteConfig.url}${siteConfig.ogImage}`,
      `${siteConfig.url}/images/hero/0303_1N0A1489.jpg`,
    ],
    telephone: siteConfig.telephone,
    priceRange: '¥¥',
    servesCuisine: [
      'Miso Ramen',
      'Osaka Miso Ramen',
      '味噌ラーメン',
      'Ramen',
      'Japanese',
      'Vegan Ramen',
      'Fermentation Cuisine',
    ],
    acceptsReservations: false,
    publicAccess: true,
    smokingAllowed: false,
    inLanguage: ['en', 'ja', 'zh-Hant', 'zh-Hans', 'ko'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Airport Center Building 2F, 1-6-5 Hotarugaike Higashimachi',
      addressLocality: 'Toyonaka',
      addressRegion: 'Osaka',
      postalCode: '560-0032',
      addressCountry: 'JP',
    },
    areaServed: [
      { '@type': 'City', name: 'Toyonaka' },
      { '@type': 'City', name: 'Ikeda' },
      { '@type': 'City', name: 'Suita' },
      { '@type': 'City', name: 'Osaka' },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.79518,
      longitude: 135.44955,
    },
    hasMap: 'https://maps.app.goo.gl/HWZm8vedVNUbZzjt5',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '11:30',
        closes: '23:59',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: '11:30',
        closes: '22:00',
      },
    ],
    sameAs: [
      siteConfig.links.official,
      'https://www.instagram.com/mitsukabose.official/',
      'https://x.com/mitsukabose',
      'https://maps.app.goo.gl/HWZm8vedVNUbZzjt5',
      'https://www.happycow.net/reviews/mitsukabozuhonten-osaka-325185',
    ],
    hasMenu: `${siteConfig.url}/menu`,
    paymentAccepted: 'Cash, Credit Card, IC Card, QR Code',
    currenciesAccepted: 'JPY',
    knowsLanguage: ['en', 'ja', 'zh-Hant', 'zh-Hans', 'ko'],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: ['en', 'ja', 'zh-Hant', 'zh-Hans', 'ko'],
    publisher: { '@id': `${siteConfig.url}/#restaurant` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurant) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
