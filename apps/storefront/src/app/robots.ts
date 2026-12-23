import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://crown-perfume-attar.vercel.app';
  const allow = ['/', '/llms.txt', '/api/aeo'];
  const disallow = ['/admin/', '/design-system/'];

  return {
    rules: [
      { userAgent: '*', allow, disallow },
      // Allow AI Search / Retrieval Crawlers (GEO + AIO)
      { userAgent: 'OAI-SearchBot', allow, disallow },
      { userAgent: 'ChatGPT-User', allow, disallow },
      { userAgent: 'PerplexityBot', allow, disallow },
      { userAgent: 'Perplexity-User', allow, disallow },
      { userAgent: 'Claude-SearchBot', allow, disallow },
      { userAgent: 'Claude-User', allow, disallow },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
