import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { FadeIn } from '@/components/Motion';
import { pages } from '@/data/pages';
import { works } from '@/data/site';

export const metadata = {
  title: '施工事例',
};

export default function WorksPage() {
  return (
    <>
      <PageHero {...pages.works} image="/images/34318907_m.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionTitle
              english="Case studies"
              title="施工の種類ごとに、状態と仕上がりを伝える。"
              lead="現行サイトの施工事例を、リニューアル後に見やすく整理できるようカード形式にしています。"
            />
          </FadeIn>
          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {works.map((work, index) => (
              <FadeIn key={work.title} delay={index * 0.06}>
                <Link href={work.href} className="group block bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={work.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex items-center justify-between gap-6 p-7">
                    <div>
                      <p className="font-display text-xs uppercase tracking-[0.28em] text-muted">{work.tag}</p>
                      <h2 className="mt-3 font-serif text-3xl font-semibold text-ink">{work.title}</h2>
                    </div>
                    <ArrowRight className="text-accent transition group-hover:translate-x-1" size={22} />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
