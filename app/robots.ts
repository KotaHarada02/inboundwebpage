import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

const DISALLOWED_PATHS = ['/admin', '/api/admin', '/api/admin/*', '/styleguide'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      // Allow AI search crawlers — being cited by AI systems benefits brand visibility
      { userAgent: 'GPTBot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'PerplexityBot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'ClaudeBot', allow: '/', disallow: DISALLOWED_PATHS },
      // Block Gemini training (doesn't affect Google Search or AI Overviews)
      { userAgent: 'Google-Extended', disallow: '/' },
      // Block ByteDance training crawler
      { userAgent: 'Bytespider', disallow: '/' },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
