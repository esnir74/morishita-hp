import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { FadeIn } from '@/components/Motion';
import { pages } from '@/data/pages';
import { site } from '@/data/site';

export const metadata = {
  title: 'お問い合わせ',
};

export default function ContactPage() {
  return (
    <>
      <PageHero {...pages.contact} image="/images/3727372_s.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeIn>
            <SectionTitle
              english="Get in touch"
              title="工事の相談、採用の相談はこちらから。"
              lead="現在は静的サイトのデモとしてフォームの見た目を用意しています。運用時は送信先APIやフォームサービスに接続できます。"
            />
            <div className="mt-8 grid gap-3">
              <a href={`tel:${site.tel.replaceAll('-', '')}`} className="inline-flex items-center gap-3 text-ink">
                <Phone size={18} className="text-accent" />
                {site.tel}
              </a>
              <p className="inline-flex items-center gap-3 text-ink">
                <Mail size={18} className="text-accent" />
                お問い合わせフォーム
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <form className="grid gap-5 bg-white p-6 shadow-soft md:p-8">
              {['お名前', 'メールアドレス', '電話番号'].map((label) => (
                <label key={label} className="grid gap-2 text-sm font-medium text-ink">
                  {label}
                  <input className="h-12 border border-line bg-base px-4 outline-none transition focus:border-accent" />
                </label>
              ))}
              <label className="grid gap-2 text-sm font-medium text-ink">
                お問い合わせ内容
                <textarea rows={7} className="border border-line bg-base px-4 py-3 outline-none transition focus:border-accent" />
              </label>
              <Link href="/contact/complete" className="inline-flex justify-center bg-soot px-7 py-4 text-sm font-medium text-white hover:bg-accent">
                内容を確認する
              </Link>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
