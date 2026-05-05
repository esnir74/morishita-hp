import Image from 'next/image';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { FadeIn } from '@/components/Motion';
import { pages } from '@/data/pages';
import { companyRows } from '@/data/site';

export const metadata = {
  title: '会社概要',
};

export default function CompanyPage() {
  return (
    <>
      <PageHero {...pages.company} image="/images/34318907_m.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn>
            <SectionTitle
              english="Profile"
              title="水と向き合い、建物の価値を守る。"
              lead="防水工事・シーリング工事を通じて建物の劣化を防ぎ、漏水事故を未然に防ぐために日々創意工夫を重ねています。"
            />
            <div className="relative mt-10 aspect-[4/3] overflow-hidden">
              <Image src="/images/3727372_s.jpg" alt="" fill className="object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <dl className="divide-y divide-line border-y border-line bg-white px-6 md:px-8">
              {companyRows.map(([key, value]) => (
                <div key={key} className="grid gap-2 py-6 md:grid-cols-[150px_1fr]">
                  <dt className="text-sm font-medium text-accent">{key}</dt>
                  <dd className="leading-7 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
