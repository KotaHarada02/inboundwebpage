import type { Metadata } from 'next';
import AccessClient from './AccessClient';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Access & Hours — 1 Stop from Itami Airport (ITM)',
  description:
    '1 min walk from Hotarugaike Station East Exit, 1 stop (3 min) from Osaka Itami Airport (ITM) on the Osaka Monorail. Open Wed–Sat 11:30–24:00, Sun 11:30–22:00.',
  path: '/access',
  ogTitle: 'Access & Hours — 1 Stop from Itami Airport (ITM) | Mitsukabose',
});

export default function AccessPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Access', path: '/access' },
        ]}
      />
      <AccessClient />
    </>
  );
}
