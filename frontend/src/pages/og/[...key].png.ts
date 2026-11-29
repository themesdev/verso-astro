// /og/<page>.png for every page and post: the image social networks show when a page is shared. Drawn at build time.
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPage, getPageSlugs, getPost, getPostSlugs, getSite } from '../../lib/content';
import { ogImage } from '../../lib/og/image';
import { siteUrl } from '../../lib/seo';

/** Pages that are not page documents, with their own title and line. Every page document (home, blog and each
 *  /<slug>/ page) gets an image too, with its page header's or hero's eyebrow. */
const FIXED: Record<string, { eyebrow: string; title: string; description: string }> = {
  privacy: { eyebrow: 'Privacy', title: 'Privacy', description: 'What we do with your email address, and what we do not do.' },
};

export const getStaticPaths = (async () => {
  const [pages, posts] = await Promise.all([getPageSlugs(), getPostSlugs()]);
  const keys = new Set([...pages.filter((slug) => /^[a-z0-9][a-z0-9-]*$/.test(slug) && !['privacy', 'thanks', 'preview', 'api', 'og'].includes(slug)), ...Object.keys(FIXED)]);
  return [...[...keys].map((key) => ({ params: { key } })), ...posts.map((p) => ({ params: { key: `blog/${p.slug}` } }))];
}) satisfies GetStaticPaths;

/** The section a page opens with (its hero or page header): its heading and eyebrow. */
function opening(sections: { _type: string; heading?: string | null; eyebrow?: string | null }[] | null | undefined) {
  return sections?.find((s) => s._type === 'heroSection' || s._type === 'pageHeaderSection') ?? null;
}

export const GET: APIRoute = async ({ params }) => {
  const key = params.key!;
  const site = await getSite();
  const host = new URL(siteUrl).host;
  let props: { title: string; description: string; eyebrow: string } | null = null;
  if (key.startsWith('blog/')) {
    const post = await getPost(key.slice(5));
    if (post) props = { title: post.title, description: post.excerpt ?? '', eyebrow: post.tags?.[0] ?? 'Blog' };
  } else if (FIXED[key]) {
    props = FIXED[key];
  } else {
    const page = await getPage(key);
    if (page) {
      const open = opening(page.sections);
      props = { title: open?.heading ?? page.title ?? site.name, description: page.description ?? site.tagline, eyebrow: key === 'home' ? 'Home' : (open?.eyebrow ?? page.title) };
    }
  }
  if (!props) return new Response('Not found', { status: 404 });
  const png = await ogImage({ ...props, siteName: site.name, host });
  return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } });
};
