import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { posts } from '@/data/site';

export function generateStaticParams() {
  const pairs = new Set(posts.map((post) => post.date.split('.').slice(0, 2).join('/')));
  return Array.from(pairs).map((pair) => {
    const [year, month] = pair.split('/');
    return { year, month };
  });
}

export function generateMetadata({ params }: { params: { year: string; month: string } }) {
  return { title: `${params.year}年${params.month}月の記事` };
}

export default function DateArchivePage({ params }: { params: { year: string; month: string } }) {
  const items = posts.filter((post) => post.date.startsWith(`${params.year}.${params.month}`));

  return (
    <>
      <PageHero english="Archive" title={`${params.year}年${params.month}月`} lead="月別の記事一覧です。" />
      <section className="bg-base px-5 py-20 md:px-8">
        <div className="mx-auto max-w-5xl bg-white p-8 shadow-soft md:p-10">
          <div className="divide-y divide-line border-y border-line">
            {items.map((post) => (
              <Link key={post.href} href={post.href} className="grid gap-2 py-5 md:grid-cols-[130px_1fr]">
                <span className="font-display text-sm text-muted">{post.date}</span>
                <span className="font-medium text-ink hover:text-accent">{post.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
