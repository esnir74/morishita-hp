import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { posts } from '@/data/site';

const categoryLabels: Record<string, string> = {
  blog01: 'お知らせ',
  news: '新着情報',
  column: 'コラム',
};

export function generateStaticParams() {
  return Object.keys(categoryLabels).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: categoryLabels[params.slug] ?? 'カテゴリ' };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const label = categoryLabels[params.slug] ?? 'カテゴリ';
  const items =
    params.slug === 'news'
      ? posts.filter((post) => post.category === '新着情報')
      : params.slug === 'column'
        ? []
        : posts.filter((post) => post.category === 'お知らせ');

  return (
    <>
      <PageHero english="Category" title={label} lead="カテゴリ別の記事一覧です。" />
      <section className="bg-base px-5 py-20 md:px-8">
        <div className="mx-auto max-w-5xl bg-white p-8 shadow-soft md:p-10">
          {items.length > 0 ? (
            <div className="divide-y divide-line border-y border-line">
              {items.map((post) => (
                <Link key={post.href} href={post.href} className="grid gap-2 py-5 md:grid-cols-[130px_1fr]">
                  <span className="font-display text-sm text-muted">{post.date}</span>
                  <span className="font-medium text-ink hover:text-accent">{post.title}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="leading-8 text-muted">現在、このカテゴリの記事はありません。</p>
          )}
        </div>
      </section>
    </>
  );
}
