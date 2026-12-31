'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { HeroImage } from '@/lib/getHeroImages';

interface HeroSectionProps {
  images: HeroImage[];
}

export default function HeroSection({ images }: HeroSectionProps) {
  const [index, setIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (images.length <= 1) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section aria-label="Mitsukabose hero" className="relative w-full bg-kasshoku-deep">
      {/* Photo stage */}
      <div className="relative w-full min-h-[70vh] md:min-h-[78vh] flex items-end overflow-hidden bg-kasshoku-deep">
        <div className="absolute inset-0">
          {images.map((image, i) => {
            if (!hydrated && i !== 0) return null;
            const active = i === index;
            return (
              <div
                key={image.src}
                aria-hidden={!active}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  active ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className="object-cover object-center"
                />
              </div>
            );
          })}
          {/* Directional dark scrim for legible bottom-left copy */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1F1A14]/92 via-[#1F1A14]/58 to-[#1F1A14]/25 md:bg-gradient-to-r md:from-[#1F1A14]/65 md:via-[#1F1A14]/20 md:to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#1F1A14]/85 via-[#1F1A14]/25 to-transparent"
          />
        </div>

        {/* Bottom-left editorial copy (always visible in SSR HTML) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-10 md:pb-14">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-light text-washi leading-[1.12] tracking-wide max-w-3xl text-balance">
            <span className="block font-sans text-xs sm:text-sm tracking-[0.22em] text-kohaku-soft mb-3 font-normal">
              Mitsukabose · みつか坊主
            </span>
            Fermented Miso Ramen &amp; Osaka Craft Beer
          </h1>

          <p className="mt-4 text-base md:text-lg text-washi/85 font-light leading-relaxed max-w-xl">
            House-blended miso broths, plant-based bowls, Minoh craft beer, and Akishika sake in Hotarugaike.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-shibu-aka hover:bg-shibu-aka-deep text-washi text-xs sm:text-sm tracking-[0.18em] uppercase font-light rounded-sm transition-colors duration-200"
              >
                View Menu
              </Link>
              <a
                href="#access"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-washi/45 hover:border-washi hover:bg-washi/10 text-washi text-xs sm:text-sm tracking-[0.18em] uppercase font-light rounded-sm transition-colors duration-200"
              >
                Directions &amp; Hours
              </a>
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-1" role="group" aria-label="Choose hero photograph">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={i === index}
                    className="py-3 px-1 cursor-pointer focus-visible:outline-kohaku"
                  >
                    <span
                      className={`block h-1 rounded-full transition-[width,background-color] duration-300 ${
                        i === index ? 'w-7 bg-kohaku-soft' : 'w-2 bg-washi/35 hover:bg-washi/60'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick-fact bar */}
      <div className="bg-kasshoku-deep text-washi/90 border-t border-washi/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-0 md:divide-x md:divide-washi/15">
          <div className="md:pr-6">
            <p className="text-sm font-medium text-washi">1 Stop from Itami Airport (ITM)</p>
            <p className="text-xs text-washi/70 font-light mt-0.5">
              3 min on Osaka Monorail to Hotarugaike + 1 min walk
            </p>
          </div>
          <div className="md:px-6">
            <p className="text-sm font-medium text-washi">Open Late · Walk-In Only</p>
            <p className="text-xs text-washi/70 font-light mt-0.5 tabular-nums">
              Wed–Sat 11:30–24:00 · Sun 11:30–22:00{' '}
              <span className="whitespace-nowrap">· Closed Mon &amp; Tue</span>
            </p>
          </div>
          <div className="md:pl-6">
            <p className="text-sm font-medium text-washi">Traveler-Friendly</p>
            <p className="text-xs text-washi/70 font-light mt-0.5">
              English menu · Vegan &amp; GF options · Suitcases welcome
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
