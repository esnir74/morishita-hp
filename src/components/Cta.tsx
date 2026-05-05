import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { site } from '@/data/site';

export default function Cta() {
  return (
    <section className="bg-water px-5 py-16 text-white md:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.3em] text-white/50">Contact</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-5xl">
            建物の不安を、早めに相談できる相手に。
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-white/72">
            雨漏り、屋上やベランダの劣化、外壁目地のひび割れなど、気になる状態があればご相談ください。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 bg-white px-7 py-4 text-sm font-medium text-water transition hover:bg-linen"
          >
            お問い合わせ
            <ArrowRight size={17} />
          </Link>
          <a
            href={`tel:${site.tel.replaceAll('-', '')}`}
            className="inline-flex items-center justify-center gap-3 border border-white/25 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <Phone size={17} />
            {site.tel}
          </a>
        </div>
      </div>
    </section>
  );
}
