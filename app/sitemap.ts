import type { MetadataRoute } from 'next';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: profile.siteUrl, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...['experience', 'projects', 'about', 'contact'].map((page) => ({
      url: `${profile.siteUrl}/${page}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${profile.siteUrl}/llms.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${profile.siteUrl}/llms-full.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${profile.siteUrl}${profile.links.resume}`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.id}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
