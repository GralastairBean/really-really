import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export async function getPosts() {
	return (await getCollection('posts')).sort(
		(a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
	);
}

export function postUrl(post: CollectionEntry<'posts'>) {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/posts/${encodeURIComponent(post.id)}/`;
}

export function formatDate(date: Date) {
	return date.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC',
	});
}
