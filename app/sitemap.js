import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';
import Service from '@/models/Service';
import { servicesData, initialBlogs } from '@/lib/seedData';
import { countryPageData } from '@/lib/pageData';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 3600; // Refresh hourly; also invalidated on blog POST

const SITE_LAST_MODIFIED = new Date('2026-12-31T00:00:00.000Z');

async function getDynamicContent() {
  try {
    await dbConnect();
    const [blogs, services] = await Promise.all([
      Blog.find({}, 'slug publishedAt updatedAt').lean(),
      Service.find({}, 'slug updatedAt').lean(),
    ]);
    return {
      dbBlogs: blogs && blogs.length > 0 ? blogs : initialBlogs,
      dbServices: services && services.length > 0 ? services : servicesData,
    };
  } catch (err) {
    console.warn('[sitemap] DB query failed, using static seed data:', err.message);
    return { dbBlogs: initialBlogs, dbServices: servicesData };
  }
}

export default async function sitemap() {
  const baseUrl = siteConfig.siteUrl;
  const { dbBlogs, dbServices } = await getDynamicContent();

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/apply', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/study-abroad', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/student-visa', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/ielts-coaching-bareilly', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/study-abroad-consultants-khatima', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/e-magazine', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/universities', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/courses', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/countries', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/compare-countries', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/service', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/about-us', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/story', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/story/ielts', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/story/pte', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/blog', priority: 0.85, changeFrequency: 'daily' },
    { path: '/events', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // /study/[slug]
  const countryRoutes = Object.keys(countryPageData).map((slug) => ({
    url: `${baseUrl}/study/${slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // /service/[slug] (deduplicated from DB + seed fallback)
  const seenServices = new Set();
  const serviceRoutes = [];
  for (const s of [...dbServices, ...servicesData]) {
    if (!s?.slug || seenServices.has(s.slug)) continue;
    seenServices.add(s.slug);
    serviceRoutes.push({
      url: `${baseUrl}/service/${s.slug}`,
      lastModified: s.updatedAt ? new Date(s.updatedAt) : SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: s.slug === 'study-visa-consultants-bareilly' || s.slug === 'visa-processing' ? 0.95 : 0.8,
    });
  }

  // /blog/[slug] (deduplicated from DB + seed fallback)
  const seenBlogs = new Set();
  const blogRoutes = [];
  for (const b of [...dbBlogs, ...initialBlogs]) {
    if (!b?.slug || seenBlogs.has(b.slug)) continue;
    seenBlogs.add(b.slug);
    const modDate = b.updatedAt || b.publishedAt;
    blogRoutes.push({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: modDate ? new Date(modDate) : SITE_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 0.75,
    });
  }

  return [...staticRoutes, ...countryRoutes, ...serviceRoutes, ...blogRoutes];
}

