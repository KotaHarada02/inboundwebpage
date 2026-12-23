import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import MitsukaValuesSection from '@/components/sections/MitsukaValuesSection';
import AccessSection from '@/components/sections/AccessSection';
import FaqSection from '@/components/sections/FaqSection';
import { getHeroImages } from '@/lib/getHeroImages';
import { DecorativeBackground } from '@/components/ui/DecorativeBackground';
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
      <DecorativeBackground />
      <HeroSection images={heroImages} />

      {/* Values section — full-width with internal max-w */}
      <MitsukaValuesSection />

      {/* Elegant divider between sections */}
      <div className="max-w-3xl mx-auto px-8 py-4" aria-hidden="true">
        <div className="divider-elegant">
          <span className="w-1.5 h-1.5 rounded-full bg-kohaku/40" />
        </div>
      </div>

      {/* Access section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <AccessSection />
      </div>

      {/* Elegant divider between sections */}
      <div className="max-w-3xl mx-auto px-8 py-4" aria-hidden="true">
        <div className="divider-elegant">
          <span className="w-1.5 h-1.5 rounded-full bg-kohaku/40" />
        </div>
      </div>

      {/* Visitor FAQ section */}
      <div className="pb-16">
        <FaqSection />
      </div>
    </div>
  );
}
