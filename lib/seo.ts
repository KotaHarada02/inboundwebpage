import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export interface OgImageSpec {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const DEFAULT_OG_IMAGE: OgImageSpec = {
  url: siteConfig.ogImage,
  width: 1920,
  height: 1280,
  alt: 'Smiling Mitsukabose chef presenting a tray of fermented small dishes at the open kitchen counter',
};

export const MULTILINGUAL_ALTERNATES: Record<string, string> = {
  en: '/',
  ja: '/ja',
  'zh-Hant': '/zh-tw',
  'zh-Hans': '/zh-cn',
  ko: '/ko',
  'x-default': '/',
};

interface PageMetadataInput {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: OgImageSpec;
  locale?: string;
  languages?: Record<string, string>;
  keywords?: string[];
}

/**
 * Build complete per-page Metadata including canonical, hreflang alternates,
 * Open Graph, and Twitter tags. Explicitly populates `images` and `siteName` so
 * Next.js shallow metadata merging never drops inherited root OG/Twitter image tags.
 */
export function buildPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  ogTitle,
  ogDescription,
  image,
  locale,
  languages,
  keywords,
}: PageMetadataInput): Metadata {
  const resolvedImage = image ?? DEFAULT_OG_IMAGE;
  const resolvedOgTitle =
    ogTitle ??
    absoluteTitle ??
    (title ? `${title} | ${siteConfig.shortName}` : siteConfig.shortName);
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: 'website',
      locale: locale ?? siteConfig.locale,
      siteName: siteConfig.shortName,
      url: path,
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [resolvedImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [resolvedImage.url],
      creator: '@mitsukabose',
      site: '@mitsukabose',
    },
  };
}
