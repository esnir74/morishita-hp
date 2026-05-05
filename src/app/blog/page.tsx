import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { FadeIn } from '@/components/Motion';
import { pages } from '@/data/pages';
import { posts } from '@/data/site';

export const metadata = {
  title: 'ブログ',
};

export default function BlogPage() {
  return (
    <>
      <PageHero {...pages.blog} image="/images/22875445_s.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <SectionTitle
              english="Articles"
              title="施工とお知らせ"
              lead="既存サイトの投稿をリニューアル後も引き継げるよう、日付・カテゴリ・タイトルを整理しています。"
            />
          </FadeIn>
          <div className="mt-12 divide-y divide-line border-y border-line bg-white px-4 md:px-8">
            {posts.map((post) => (
              <Link key={post.href} href={post.href} className="group grid gap-3 py-7 md:grid-cols-[130px_110px_1fr_auto] md:items-center">
                <span className="font-display text-sm text-muted">{post.date}</span>
                <span className="w-fit border border-line px-3 py-1 text-xs text-accent">{post.category}</span>
                <span className="font-medium text-ink transition-transform group-hover:translate-x-2">{post.title}</span>
                <ArrowRight className="hidden text-muted md:block" size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
