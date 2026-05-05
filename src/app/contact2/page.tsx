import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { FadeIn } from '@/components/Motion';
import { pages } from '@/data/pages';
import { site } from '@/data/site';

export const metadata = {
  title: '採用情報',
};

const rows = [
  ['求人職種', '防水工事・シーリング工事職人'],
  ['雇用形態', '正社員、アルバイト'],
  ['勤務時間', '8:00〜17:00 ※現場により異なる場合があります'],
  ['休日', '日曜・祝日・GW・夏季・年末年始'],
  ['給与', '未経験 12,000円/日〜、経験者 13,000円/日〜、アルバイト 9,000円/日〜'],
  ['福利厚生', '社会保険完備、交通費支給、資格取得支援制度、道具支給'],
  ['連絡先', site.tel],
];

export default function RecruitPage() {
  return (
    <>
      <PageHero {...pages.recruit} image="/images/34203534_s.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeIn>
            <SectionTitle
              english="Join us"
              title="一生使える技術を、現場で身につける。"
              lead="経験・未経験を問わず、建物を守る専門工事に向き合える方を募集しています。資格取得支援もあり、技術を伸ばせる環境です。"
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <dl className="divide-y divide-line border-y border-line bg-white px-6 md:px-8">
              {rows.map(([key, value]) => (
                <div key={key} className="grid gap-2 py-5 md:grid-cols-[150px_1fr]">
                  <dt className="text-sm font-medium text-accent">{key}</dt>
                  <dd className="leading-7 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-3 bg-soot px-7 py-4 text-sm font-medium text-white hover:bg-accent">
              応募・問い合わせをする
              <ArrowRight size={17} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
