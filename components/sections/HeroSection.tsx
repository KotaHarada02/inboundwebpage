'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { HeroImage } from '@/lib/getHeroImages';

interface HeroSectionProps {
  images: HeroImage[];
}

export default function HeroSection({ images }: HeroSectionProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section
      aria-label="Mitsukabose hero"
      className="relative w-full h-[94vh] overflow-hidden"
    >
      {/* Background slideshow with parallax + crossfade */}
      <Parallax speed={-20} className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          {images.map((image, i) =>
            i === index ? (
              <motion.div
                key={image.src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  priority={i === 0}
                />
                {/* Multi-layer gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-[rgba(31,26,20,0.6)] via-[rgba(31,26,20,0.2)] to-[rgba(31,26,20,0.75)]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[rgba(31,26,20,0.3)] via-transparent to-[rgba(31,26,20,0.3)]" />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>
      </Parallax>

      {/* Floating kanji decoration */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <motion.span
          className="absolute top-[12%] right-[8%] font-serif text-[12rem] md:text-[18rem] text-washi/[0.04] leading-none select-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.8 }}
        >
          醸
        </motion.span>
        <motion.span
          className="absolute bottom-[15%] left-[5%] font-serif text-[8rem] md:text-[12rem] text-washi/[0.03] leading-none select-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1.2 }}
        >
          味
        </motion.span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 md:px-8 pb-24 md:pb-20">
        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <Badge variant="location" pulseDot>
            Hotarugaike · 1 Stop from Itami Airport (ITM) · Osaka
          </Badge>
        </motion.div>

        {/* Title block */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] font-light text-washi mb-4 tracking-wide text-balance leading-[1.1]">
            <span className="block">Mitsukabose</span>
            <motion.span
              className="block text-2xl md:text-3xl text-kohaku-soft mt-3 tracking-[0.35em] font-light"
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={{ duration: 1.2, delay: 0.5 }}
            >
              みつか坊主
            </motion.span>
          </h1>
        </motion.div>

        {/* Tagline with elegant dividers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center gap-4 mb-10"
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-kohaku-soft/60" />
          <p className="font-serif text-lg md:text-xl text-washi/80 font-light italic tracking-wide">
            Fermented Miso Ramen &amp; Craft Beer
          </p>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-kohaku-soft/60" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-base md:text-lg text-washi/70 mb-10 max-w-xl font-light leading-relaxed"
        >
          Fermented miso ramen, vegan options &amp; local craft beer, 1 min from Hotarugaike Station.
          <span className="block mt-1 text-washi/50">
            Just one monorail stop from Osaka Itami Airport (ITM).
          </span>
        </motion.p>

        {/* CTAs using ButtonLink component (proper <a> semantics without nested <button>) */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <ButtonLink href="/menu" variant="primary" size="lg" aria-label="View full menu">
            View Menu
          </ButtonLink>
          <ButtonLink href="/access" variant="outline-light" size="lg" aria-label="Restaurant access">
            Access
          </ButtonLink>
          <ButtonLink href="/events" variant="outline-light" size="lg" aria-label="Special events">
            Events
          </ButtonLink>
        </motion.div>
      </div>

      {/* Slideshow indicators */}
      <div className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`transition-all duration-500 rounded-full ${
              i === index
                ? 'w-8 h-1 bg-kohaku-soft'
                : 'w-1 h-1 bg-washi/30 hover:bg-washi/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll-down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center text-washi/50 pointer-events-none"
        aria-hidden="true"
      >
        <p className="text-[9px] tracking-[0.5em] uppercase mb-3 font-light">Scroll</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-washi/40 to-transparent"
        />
      </motion.div>

      {/* Bottom fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
