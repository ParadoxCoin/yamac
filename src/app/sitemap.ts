import type { MetadataRoute } from 'next';
import { landingPages } from '@/lib/content/landingPages';
import { blogPosts } from '@/lib/content/blogPosts';
import { siteConfig } from '@/lib/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const locales = ['tr', 'en', 'ru', 'ar'] as const;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  // Localized homepages
  for (const locale of locales) {
    entries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: locale === 'tr' ? 1.0 : 0.9,
      alternates: {
        languages: {
          'tr-TR': `${baseUrl}/tr`,
          'en-US': `${baseUrl}/en`,
          'ru-RU': `${baseUrl}/ru`,
          'ar-SA': `${baseUrl}/ar`,
          'x-default': `${baseUrl}/tr`,
        },
      },
    });
  }

  // Blog index pages (only locales with published articles)
  for (const blogLocale of ['tr', 'en'] as const) {
    entries.push({
      url: `${baseUrl}/${blogLocale}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
      alternates: {
        languages: {
          'tr-TR': `${baseUrl}/tr/blog`,
          'en-US': `${baseUrl}/en/blog`,
          'x-default': `${baseUrl}/tr/blog`,
        },
      },
    });
  }

  // SEO landing pages (each in its target locale only)
  for (const page of Object.values(landingPages)) {
    entries.push({
      url: `${baseUrl}/${page.locale}/${page.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // Individual blog posts (each in its target locale only)
  for (const post of Object.values(blogPosts)) {
    entries.push({
      url: `${baseUrl}/${post.locale}/blog/${post.slug}`,
      lastModified: new Date(post.publishDate),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
