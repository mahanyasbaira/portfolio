import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: profile.siteUrl, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${profile.siteUrl}/llms.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${profile.siteUrl}/llms-full.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${profile.siteUrl}${profile.links.resume}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
