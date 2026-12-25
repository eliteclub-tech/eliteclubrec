import type { APIRoute } from 'astro';
import { getPublishedEvents, getPublishedMembers } from '@/lib/queries/content';
import { getSiteUrl } from '@/lib/supabase/config';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ request, cookies, url }) => {
  const siteUrl = getSiteUrl(url.origin);
  const [{ members }, { events }] = await Promise.all([
    getPublishedMembers(request, cookies),
    getPublishedEvents(request, cookies),
  ]);

  const staticRoutes = ['/', '/about', '/activities', '/members', '/events', '/contact'];

  const urls: Array<{ loc: string; lastmod?: string; priority: string }> = [
    ...staticRoutes.map((route) => ({
      loc: `${siteUrl}${route}`,
      priority: route === '/' ? '1.0' : '0.8',
    })),
    ...members.map((m) => ({
      loc: `${siteUrl}/members/${m.slug}`,
      lastmod: m.updated_at ? new Date(m.updated_at).toISOString().split('T')[0] : undefined,
      priority: '0.7',
    })),
    ...events.map((e) => ({
      loc: `${siteUrl}/events/${e.slug}`,
      lastmod: e.updated_at ? new Date(e.updated_at).toISOString().split('T')[0] : undefined,
      priority: '0.7',
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ''}
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
};
