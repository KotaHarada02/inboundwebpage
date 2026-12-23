import type { Metadata } from 'next';
import EventsClient from './EventsClient';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Events & Guest Rewards — Hotarugaike, Osaka',
  description:
    'Visit Mitsukabose in Hotarugaike, Osaka and mention our website during your dine-in visit to receive a complimentary Mitsukabose sticker.',
  path: '/events',
  ogTitle: 'Events & Guest Rewards — Hotarugaike, Osaka | Mitsukabose',
});

export default function EventsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events' },
        ]}
      />
      <EventsClient />
    </>
  );
}
