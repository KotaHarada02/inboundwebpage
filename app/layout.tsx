import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from '@/components/Providers';
import Header from '@/components/Header';
import { Footer } from '@/components/ui/Footer';
import { RestaurantJsonLd } from '@/components/seo/RestaurantJsonLd';
import { DEFAULT_OG_IMAGE } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';

// next/font は vinext だと 500 個近い @font-face を全ページの HTML にインライン展開し
// （約 450 KB）、Worker の CPU 時間を押し上げる。外部スタイルシートとして読み込む。
const CF_WEB_ANALYTICS_TOKEN = 'bc72d5c1e7f3488cb23573562512e51b';

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Noto+Serif+JP:wght@300;400;500;700&display=swap';

const SITE_URL = siteConfig.url;
const SITE_TITLE = 'Mitsukabose — Miso Ramen & Craft Beer near Itami Airport, Osaka';
const SITE_DESCRIPTION = siteConfig.description;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF7F1' },
    { media: '(prefers-color-scheme: dark)', color: '#1F1A14' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | Mitsukabose',
  },
  description: SITE_DESCRIPTION,
  applicationName: siteConfig.shortName,
  authors: [{ name: siteConfig.shortName, url: SITE_URL }],
  creator: siteConfig.shortName,
  publisher: siteConfig.shortName,
  generator: 'Next.js',
  keywords: [
    'Mitsukabose',
    'みつか坊主',
    'miso ramen',
    'miso ramen Osaka',
    'Osaka miso ramen',
    '味噌ラーメン',
    '大阪 味噌ラーメン',
    '大阪 ラーメン',
    '伊丹空港 ラーメン',
    'Itami Airport ramen',
    'Osaka Airport ramen',
    'vegan ramen Osaka',
    'vegetarian ramen Osaka',
    'gluten-free beer Osaka',
    'fermentation',
    '発酵',
    'craft beer',
    'クラフトビール',
    'Minoh Beer',
    'Orizé Brewing',
    'Akishika sake',
    '秋鹿',
    'Hotarugaike',
    '蛍池',
    'Toyonaka',
    '豊中',
    'Osaka ramen',
  ],
  category: 'restaurant',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: SITE_URL,
    siteName: siteConfig.shortName,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
    creator: '@mitsukabose',
    site: '@mitsukabose',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  other: {
    'msapplication-TileColor': '#5B3A29',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        {/* Cloudflare Web Analytics。Worker が返す HTML には自動挿入されないため直接書く（トークンは公開値） */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN })}
        />
      </head>
      <body className="bg-background text-foreground antialiased overflow-x-hidden">
        <RestaurantJsonLd />
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-kasshoku focus:text-washi focus:px-4 focus:py-2 focus:rounded"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
