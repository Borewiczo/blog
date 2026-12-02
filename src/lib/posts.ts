import { getCollection, type CollectionEntry } from 'astro:content';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export async function getPosts(): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postUrl = (post: CollectionEntry<'posts'>) => `${base}artykuly/${post.id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
