import Link from 'next/link';

export const metadata = {
  title: 'お問い合わせありがとうございます',
};

export default function ContactCompletePage() {
  return (
    <section className="bg-base px-5 pb-20 pt-36 md:px-8">
      <div className="mx-auto max-w-3xl bg-white p-8 shadow-soft md:p-12">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-accent">Thanks</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold">お問い合わせありがとうございます</h1>
        <p className="mt-6 leading-8 text-muted">
          内容を確認のうえ、担当者よりご連絡いたします。回答まで数日かかる場合があります。
        </p>
        <Link href="/" className="mt-8 inline-flex bg-soot px-6 py-3 text-sm font-medium text-white">
          トップへ戻る
        </Link>
      </div>
    </section>
  );
}
