import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { navItems, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-soot text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:px-8 lg:py-20">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.28em] text-white/45">
            Morishita Bosui
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold">{site.name}</h2>
          <p className="mt-5 max-w-xl leading-8 text-white/68">
            防水工事・シーリング工事・長尺シート施工・塗装工事を通じて、雨や水から建物と暮らしを守ります。
          </p>
          <div className="mt-8 grid gap-3 text-sm text-white/72">
            <p className="flex items-center gap-3">
              <MapPin size={17} />
              {site.address}
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} />
              {site.tel}
            </p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.25em] text-white/42">Menu</p>
            <nav className="mt-4 grid gap-3">
              {[{ label: 'Home', href: '/' }, ...navItems, { label: 'お問い合わせ', href: '/contact' }].map(
                (item) => (
                  <Link key={item.href} href={item.href} className="text-white/72 transition hover:text-white">
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.25em] text-white/42">
              Sitemap
            </p>
            <nav className="mt-4 grid gap-3">
              <Link href="/work#waterproof" className="text-white/72 transition hover:text-white">
                防水工事
              </Link>
              <Link href="/work#sealing" className="text-white/72 transition hover:text-white">
                シーリング工事
              </Link>
              <Link href="/work#sheet" className="text-white/72 transition hover:text-white">
                長尺シート施工
              </Link>
              <Link href="/work#painting" className="text-white/72 transition hover:text-white">
                塗装工事
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/45">
        Copyright © 株式会社 森下防水 All Rights Reserved.
      </div>
    </footer>
  );
}
