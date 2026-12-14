import type { APIRoute } from 'astro';
import { destinations } from '../data/destinations';
import { journeys } from '../data/journeys';
import { articles } from '../data/journal';
import { client } from '../data/client';
export const GET: APIRoute = () => {
  const origin = client.canonicalOrigin ?? 'http://127.0.0.1:4321';
  const paths = [
    '/',
    '/explore/',
    '/journeys/',
    '/experiences/',
    '/about/',
    '/plan/',
    '/privacy/',
    '/journal/',
    ...articles.map((a) => '/journal/' + a.slug + '/'),
    ...destinations.map((d) => '/destinations/' + d.slug + '/'),
    ...journeys.map((j) => '/journeys/' + j.slug + '/'),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((path) => '<url><loc>' + new URL(path, origin).href + '</loc></url>').join('') +
    '</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
