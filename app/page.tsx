import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import SignatureBowlsSection from '@/components/sections/SignatureBowlsSection';
import FermentationCraftSection from '@/components/sections/FermentationCraftSection';
import AccessSection from '@/components/sections/AccessSection';
import FaqSection from '@/components/sections/FaqSection';
import { getHeroImages } from '@/lib/getHeroImages';
import { buildPageMetadata, MULTILINGUAL_ALTERNATES } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  absoluteTitle: 'Mitsukabose — Miso Ramen & Craft Beer near Itami Airport, Osaka',
  description:
    'Mitsukabose (みつか坊主) serves fermented miso ramen, vegan ramen, Akishika sake & craft beer 1 min from Hotarugaike Station (1 stop from Itami Airport ITM).',
  path: '/',
  languages: MULTILINGUAL_ALTERNATES,
});

export default function Home() {
  const heroImages = getHeroImages();

  return (
    <div className="min-h-screen bg-background">
      <HeroSection images={heroImages} />
      <SignatureBowlsSection />
      <FermentationCraftSection />
      <AccessSection />
      <FaqSection />
    </div>
  );
}
