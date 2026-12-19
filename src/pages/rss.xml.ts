import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: 'Blog — mgr Wiktoria Waszkiewicz, psycholog dziecięcy',
    description:
      'Teksty dla rodziców o emocjach dzieci, pierwszej wizycie u psychologa i wspieraniu rozwoju. Słubice.',
    site: context.site ?? 'https://wiktoria.mahawir.pl',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
    customData: '<language>pl-PL</language>',
  });
}
