import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { posts } from '@/data/site';

export function generateStaticParams() {
  return posts.map((post) => ({ id: post.href.split('/').pop() as string }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const post = posts.find((item) => item.href.endsWith(params.id));
  return { title: post?.title ?? 'ブログ' };
}

export default function BlogDetailPage({ params }: { params: { id: string } }) {
  const post = posts.find((item) => item.href.endsWith(params.id));
  if (!post) notFound();

  return (
    <>
      <PageHero english={post.category} title={post.title} lead={`${post.date} に公開されたお知らせです。`} image="/images/34203534_s.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <article className="prose prose-lg mx-auto max-w-3xl bg-white p-8 shadow-soft prose-p:leading-8 md:p-12">
          <p className="text-sm text-accent">{post.date} / {post.category}</p>
          <h2 className="font-serif text-3xl font-semibold text-ink">お知らせ本文</h2>
          <p>
            こちらは既存サイトの記事を移行するための詳細ページです。リニューアル時には、現行WordPressの記事本文・画像・カテゴリ情報をここへ流し込む想定です。
          </p>
          <p>
            防水工事やシーリング工事の施工経過、完了報告、採用のお知らせなどを読みやすく整理し、相談や応募につながる導線を設けます。
          </p>
          <Link href="/blog" className="inline-flex bg-soot px-6 py-3 text-sm font-medium text-white no-underline">
            ブログ一覧へ戻る
          </Link>
        </article>
      </section>
    </>
  );
}
