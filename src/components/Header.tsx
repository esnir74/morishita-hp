'use client';

import Link from 'next/link';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems, site } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? 'bg-base/88 shadow-sm backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group flex items-center gap-3 text-ink">
          <span className="grid h-11 w-11 place-items-center border border-ink/25 bg-white/70 font-display text-xl text-water backdrop-blur">
            M
          </span>
          <span className="leading-none">
            <span className="block font-serif text-lg font-semibold tracking-wide">
              株式会社 森下防水
            </span>
            <span className="mt-1 block font-display text-[11px] uppercase tracking-[0.28em] text-muted">
              Morishita Bosui
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-ink transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.tel.replaceAll('-', '')}`}
            className="inline-flex h-11 items-center gap-2 border border-ink/15 bg-white/55 px-4 text-sm text-ink backdrop-blur transition hover:border-accent hover:text-accent"
          >
            <Phone size={16} />
            {site.tel}
          </a>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center bg-soot px-5 text-sm font-medium text-white transition hover:bg-accent"
          >
            お問い合わせ
          </Link>
        </div>

        <button
          type="button"
          aria-label="メニューを開閉"
          className="grid h-11 w-11 place-items-center border border-ink/15 bg-white/70 text-ink lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-base px-5 py-6 shadow-soft lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-line py-4 font-serif text-xl text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-5 inline-flex justify-center bg-soot px-5 py-4 text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              お問い合わせ
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
