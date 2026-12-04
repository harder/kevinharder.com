import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { blogDescription, getPublishedPosts } from '../content/blog';
import { profile } from '../content/profile';

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new Error('The Blog RSS feed requires Astro’s site URL.');
  }

  const posts = await getPublishedPosts();

  return rss({
    title: `${profile.name} | Blog`,
    description: blogDescription,
    site: new URL('/blog/', site),
    customData: '<language>en-us</language>',
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: new Date(data.published),
      link: new URL(`/blog/${id}/`, site).href
    }))
  });
};
