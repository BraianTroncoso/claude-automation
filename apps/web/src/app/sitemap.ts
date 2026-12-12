import { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { SITE_URL } from '@/lib/site';
import { DASHBOARDS } from '@/lib/indec/types';
import { getAllEntries } from '@/lib/wikiIa';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    ...DASHBOARDS.map(d => ({ url: `${SITE_URL}/recursos/${d.slug}/`, changeFrequency: 'daily' as const, priority: 0.7 })),
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: { languages: { es: SITE_URL, en: `${SITE_URL}/en/`, pt: `${SITE_URL}/pt/` } },
    },
    {
      url: `${SITE_URL}/agenthub/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { es: `${SITE_URL}/agenthub/`, en: `${SITE_URL}/en/agenthub/`, pt: `${SITE_URL}/pt/agenthub/` } },
    },
    {
      url: `${SITE_URL}/en/agenthub/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: { languages: { es: `${SITE_URL}/agenthub/`, en: `${SITE_URL}/en/agenthub/`, pt: `${SITE_URL}/pt/agenthub/` } },
    },
    {
      url: `${SITE_URL}/pt/agenthub/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: { languages: { es: `${SITE_URL}/agenthub/`, en: `${SITE_URL}/en/agenthub/`, pt: `${SITE_URL}/pt/agenthub/` } },
    },
    // English home: same consulting landing with English metadata and JSON-LD.
    {
      url: `${SITE_URL}/en/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
      alternates: { languages: { es: SITE_URL, en: `${SITE_URL}/en/`, pt: `${SITE_URL}/pt/` } },
    },
    // Portuguese home: same landing with Portuguese metadata and JSON-LD.
    {
      url: `${SITE_URL}/pt/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
      alternates: { languages: { es: SITE_URL, en: `${SITE_URL}/en/`, pt: `${SITE_URL}/pt/` } },
    },
    // English counterpart of the ia-router page.
    {
      url: `${SITE_URL}/en/recursos/ia-router/`,
      lastModified: new Date('2026-10-07'),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { es: `${SITE_URL}/recursos/ia-router/`, en: `${SITE_URL}/en/recursos/ia-router/`, pt: `${SITE_URL}/pt/recursos/ia-router/` } },
    },
    // Portuguese counterpart of the ia-router page.
    {
      url: `${SITE_URL}/pt/recursos/ia-router/`,
      lastModified: new Date('2026-10-07'),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { es: `${SITE_URL}/recursos/ia-router/`, en: `${SITE_URL}/en/recursos/ia-router/`, pt: `${SITE_URL}/pt/recursos/ia-router/` } },
    },
    {
      url: `${SITE_URL}/en/recursos/pypi-stats/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.5,
      alternates: { languages: { es: `${SITE_URL}/recursos/pypi-stats/`, en: `${SITE_URL}/en/recursos/pypi-stats/`, pt: `${SITE_URL}/pt/recursos/pypi-stats/` } },
    },
    {
      url: `${SITE_URL}/pt/recursos/pypi-stats/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.5,
      alternates: { languages: { es: `${SITE_URL}/recursos/pypi-stats/`, en: `${SITE_URL}/en/recursos/pypi-stats/`, pt: `${SITE_URL}/pt/recursos/pypi-stats/` } },
    },
    {
      url: `${SITE_URL}/portfolio/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/recursos/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/recursos/ia-router/`,
      lastModified: new Date('2026-10-07'),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages: { es: `${SITE_URL}/recursos/ia-router/`, en: `${SITE_URL}/en/recursos/ia-router/` } },
    },
    {
      url: `${SITE_URL}/recursos/pypi-stats/`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.5,
      alternates: { languages: { es: `${SITE_URL}/recursos/pypi-stats/`, en: `${SITE_URL}/en/recursos/pypi-stats/` } },
    },
    {
      url: `${SITE_URL}/privacidad/`,
      lastModified: new Date('2026-08-05'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // "Experto en IA" wiki: Spanish only, lastModified comes from each entry's frontmatter.
  const wikiEntries = getAllEntries();
  const wikiRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/experto-ia/`,
      lastModified: new Date(wikiEntries.reduce((latest, entry) => (entry.updated > latest ? entry.updated : latest), '2026-12-10')),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...wikiEntries.map((entry) => ({
      url: `${SITE_URL}/experto-ia/${entry.slug}/`,
      lastModified: new Date(entry.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  return [...staticRoutes, ...wikiRoutes];
}
