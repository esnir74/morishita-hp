import Image from 'next/image';
import { notFound } from 'next/navigation';
import Cta from '@/components/Cta';
import PageHero from '@/components/PageHero';
import { works } from '@/data/site';

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.href.split('/').pop() as string }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const work = works.find((item) => item.href.endsWith(params.slug));
  return { title: work?.title ?? '施工事例' };
}

export default function WorkDetailPage({ params }: { params: { slug: string } }) {
  const work = works.find((item) => item.href.endsWith(params.slug));
  if (!work) notFound();

  return (
    <>
      <PageHero english={work.tag} title={work.title} lead="施工前の状態確認から仕上げまで、建物ごとの条件に合わせて丁寧に進めます。" image={work.image} />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <article className="mx-auto grid max-w-6xl gap-12 bg-white p-6 shadow-soft md:p-10 lg:grid-cols-[1fr_0.9fr]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={work.image} alt="" fill className="object-cover" />
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Project note</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-ink">建物の状態に合わせた防水施工</h2>
            <p className="mt-6 leading-8 text-muted">
              既存サイトに掲載されている施工事例を、リニューアル時に個別ページとして展開する想定の詳細ページです。実写真や工程写真が揃い次第、施工前・施工中・施工後を時系列で掲載できます。
            </p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              <div className="grid grid-cols-[120px_1fr] py-4">
                <dt className="text-sm text-accent">工事種別</dt>
                <dd>{work.title}</dd>
              </div>
              <div className="grid grid-cols-[120px_1fr] py-4">
                <dt className="text-sm text-accent">対象</dt>
                <dd>屋上・外壁・共用部など</dd>
              </div>
            </dl>
          </div>
        </article>
      </section>
      <Cta />
    </>
  );
}
