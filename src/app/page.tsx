import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Cta from '@/components/Cta';
import { FadeIn, MotionImage } from '@/components/Motion';
import SectionTitle from '@/components/SectionTitle';
import { companyRows, posts, services, site, strengths, works } from '@/data/site';

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-soot text-white image-grain">
        <MotionImage
          className="absolute inset-0"
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 12, ease: 'easeOut' }}
        >
          <Image
            src="/images/34318907_m.jpg"
            alt="緑に囲まれた住宅街"
            fill
            priority
            className="object-cover opacity-72"
          />
        </MotionImage>
        <div className="absolute inset-0 bg-gradient-to-r from-soot/88 via-soot/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-soot to-transparent" />

        <div className="relative mx-auto flex min-h-screen max-w-7xl items-end px-5 pb-24 pt-28 md:px-8 lg:pb-32">
          <div className="max-w-3xl">
            <FadeIn>
              <p className="font-display text-sm uppercase tracking-[0.34em] text-white/60">
                Waterproofing Specialist
              </p>
            </FadeIn>
            <FadeIn delay={0.12}>
              <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.15] text-balance md:text-7xl">
                雨と水から、
                <br />
                建物の時間を守る。
              </h1>
            </FadeIn>
            <FadeIn delay={0.24}>
              <p className="mt-7 max-w-2xl leading-9 text-white/78">
                江戸川区を拠点に、防水工事・シーリング工事・長尺シート施工・塗装工事まで。
                見えない劣化に向き合い、暮らしの安心を静かに支えます。
              </p>
            </FadeIn>
            <FadeIn delay={0.36}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-3 bg-white px-7 py-4 text-sm font-medium text-ink transition hover:bg-linen"
                >
                  業務案内を見る
                  <ArrowRight size={17} />
                </Link>
                <Link
                  href="/menu"
                  className="inline-flex items-center justify-center border border-white/28 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  施工事例を見る
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
        <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-xs uppercase tracking-[0.28em] text-white/58 md:flex">
          Scroll
          <ChevronDown className="animate-bounce" size={16} />
        </div>
      </section>

      <section className="bg-base px-5 py-12 md:px-8">
        <FadeIn className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.28em] text-accent">News</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold">新着情報</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group grid gap-3 py-6 md:grid-cols-[120px_110px_1fr_auto] md:items-center"
              >
                <span className="font-display text-sm text-muted">{post.date}</span>
                <span className="w-fit border border-line px-3 py-1 text-xs text-accent">{post.category}</span>
                <span className="font-medium text-ink transition-transform duration-300 group-hover:translate-x-2">
                  {post.title}
                </span>
                <ArrowRight size={17} className="hidden text-muted md:block" />
              </Link>
            ))}
          </div>
        </FadeIn>
      </section>

      <section className="bg-white px-5 py-20 md:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeIn>
            <SectionTitle
              english="About us"
              title="建物の寿命を、静かに伸ばす仕事。"
              lead="建物は日光・雨・雪・風・紫外線によって少しずつ劣化します。森下防水は、漏水事故を未然に防ぎ、建物の資産価値を保つために現場ごとの状態へ丁寧に向き合います。"
            />
            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-6 text-sm text-muted">
              <p>
                <span className="block font-display text-4xl text-water">4</span>
                専門工事項目
              </p>
              <p>
                <span className="block font-display text-4xl text-water">Edogawa</span>
                地域密着
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/4]">
              <Image src="/images/24462706_s.jpg" alt="明るい住まいの室内" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-5 hidden max-w-xs bg-base p-8 shadow-soft md:block">
              <p className="font-serif text-xl leading-8 text-ink">
                雨の前に整える。
                <br />
                劣化の前に見つける。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-linen px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionTitle
              english="Strengths"
              title="防水専門会社として大切にしていること。"
              lead="派手な施工ではなく、建物に必要な処置を見落とさずに積み重ねる。小さな確認の精度が、長い安心につながります。"
            />
          </FadeIn>
          <div className="mt-12 grid gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item, index) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={index * 0.06} className="bg-linen">
                  <div className="min-h-[260px] p-7">
                    <Icon className="text-accent" size={28} />
                    <h3 className="mt-8 font-serif text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-5 leading-8 text-muted">{item.text}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-soot px-5 py-20 text-white md:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <FadeIn>
              <SectionTitle
                english="Services"
                title="雨仕舞いを整える、4つの業務。"
                lead="屋上、外壁、床面、塗装。水が関わる場所を総合的に見て、建物に合う施工を提案します。"
                light
              />
            </FadeIn>
            <Link href="/work" className="inline-flex items-center gap-3 text-sm text-white/72 hover:text-white">
              すべての業務を見る
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.title} delay={index * 0.06}>
                  <Link href={service.href} className="group relative block min-h-[320px] overflow-hidden">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      className="object-cover opacity-52 transition duration-700 group-hover:scale-105 group-hover:opacity-68"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-soot via-soot/60 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <Icon className="text-white/72" size={26} />
                      <p className="mt-6 font-display text-xs uppercase tracking-[0.24em] text-white/45">
                        {service.english}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-semibold">{service.title}</h3>
                      <p className="mt-4 max-w-lg leading-7 text-white/68">{service.text}</p>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-base px-5 py-20 md:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <FadeIn>
              <SectionTitle english="Works" title="施工事例" lead="既存サイトに掲載されている施工事例を、写真が映えるカード型で整理しました。" />
            </FadeIn>
            <Link href="/menu" className="inline-flex items-center gap-3 text-sm text-accent hover:text-ink">
              施工事例一覧
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {works.map((work, index) => (
              <FadeIn key={work.title} delay={index * 0.06}>
                <Link href={work.href} className="group block bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={work.image}
                      alt=""
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-display text-xs uppercase tracking-[0.24em] text-muted">{work.tag}</p>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">{work.title}</h3>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <FadeIn>
            <SectionTitle
              english="Company"
              title="江戸川区から、建物を守る施工を。"
              lead="大規模なビルやマンションから個人住宅まで、建物と水の関係を理解した職人の視点で対応します。"
            />
          </FadeIn>
          <FadeIn delay={0.12}>
            <dl className="divide-y divide-line border-y border-line">
              {companyRows.map(([key, value]) => (
                <div key={key} className="grid gap-2 py-5 md:grid-cols-[150px_1fr]">
                  <dt className="text-sm font-medium text-accent">{key}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </section>

      <Cta />
    </>
  );
}
