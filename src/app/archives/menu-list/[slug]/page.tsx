import { redirect } from 'next/navigation';
import { works } from '@/data/site';

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.legacyHref.split('/').pop() as string }));
}

export default function LegacyWorkPage({ params }: { params: { slug: string } }) {
  const decodedSlug = decodeURIComponent(params.slug);
  const work = works.find((item) => {
    const legacySlug = item.legacyHref.split('/').pop();
    return legacySlug === params.slug || legacySlug === decodedSlug;
  });
  redirect(work?.href ?? '/menu');
}
