import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [
    { url: baseUrl, lastModified: new Date(), priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/attractions`, lastModified: new Date(), priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/food`, lastModified: new Date(), priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/ai-trip-planner`, lastModified: new Date(), priority: 0.8, changeFrequency: 'weekly' as const },
  ];
}