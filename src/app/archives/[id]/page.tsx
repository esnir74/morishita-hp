import { redirect } from 'next/navigation';
import { posts } from '@/data/site';

export function generateStaticParams() {
  return posts.map((post) => ({ id: post.legacyHref.split('/').pop() as string }));
}

export default function LegacyPostPage({ params }: { params: { id: string } }) {
  const post = posts.find((item) => item.legacyHref.endsWith(params.id));
  redirect(post?.href ?? '/blog');
}
