import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { navItems, posts, services, works } from '@/data/site';

export const metadata = {
  title: 'サイトマップ',
};

export default function SitemapPage() {
  const links = [
    { label: 'HOME', href: '/' },
    ...navItems,
    { label: 'お問い合わせ', href: '/contact' },
    ...services.map((item) => ({ label: item.title, href: item.href })),
    ...works.map((item) => ({ label: item.title, href: item.href })),
    ...posts.map((item) => ({ label: item.title, href: item.href })),
  ];

  return (
    <>
      <PageHero english="Sitemap" title="サイトマップ" lead="サイト内の主要ページ一覧です。" />
      <section className="bg-base px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-3 bg-white p-8 shadow-soft md:p-10">
          {links.map((link) => (
            <Link key={`${link.href}-${link.label}`} href={link.href} className="border-b border-line py-3 text-ink hover:text-accent">
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
