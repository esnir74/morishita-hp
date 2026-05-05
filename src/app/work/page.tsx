import Image from 'next/image';
import Cta from '@/components/Cta';
import { FadeIn } from '@/components/Motion';
import PageHero from '@/components/PageHero';
import SectionTitle from '@/components/SectionTitle';
import { pages } from '@/data/pages';
import { services } from '@/data/site';

export const metadata = {
  title: '業務案内',
};

const sectionIds = ['waterproof', 'sealing', 'sheet', 'painting'];

export default function WorkPage() {
  return (
    <>
      <PageHero {...pages.work} image="/images/23558644_s.jpg" />
      <section className="bg-base px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionTitle
              english="What we do"
              title="水の通り道を読み、建物に必要な工事を選ぶ。"
              lead="既存の防水層や下地、外壁目地、床面の状態を見ながら、漏水事故を未然に防ぐための施工を行います。"
            />
          </FadeIn>
          <div className="mt-14 grid gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.title} delay={index * 0.06}>
                  <article
                    id={sectionIds[index]}
                    className="grid overflow-hidden bg-white shadow-soft lg:grid-cols-[0.9fr_1.1fr]"
                  >
                    <div className="relative min-h-[300px]">
                      <Image src={service.image} alt="" fill className="object-cover" />
                    </div>
                    <div className="p-8 md:p-12">
                      <Icon className="text-accent" size={30} />
                      <p className="mt-8 font-display text-xs uppercase tracking-[0.28em] text-muted">
                        {service.english}
                      </p>
                      <h2 className="mt-3 font-serif text-3xl font-semibold text-ink md:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-6 leading-8 text-muted">{service.text}</p>
                      <p className="mt-5 leading-8 text-muted">
                        現地確認をもとに、劣化状況・利用環境・今後のメンテナンス性まで考えて施工内容をご提案します。
                      </p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
