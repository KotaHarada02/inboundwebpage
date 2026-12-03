import type { Metadata } from 'next';
import EventsClient from './EventsClient';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Events & Guest Rewards — Hotarugaike, Osaka',
  description:
    'Visit Mitsukabose in Hotarugaike, Osaka for dine-in guest rewards: mention our website for a free sticker, or share a Google Maps review for a miso sample.',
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
