import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.niramayah.in';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Disallow any internal admin or hidden routes here if needed in the future
      // disallow: '/private/', 
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}