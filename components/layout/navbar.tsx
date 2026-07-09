'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { navItems, services, site } from '@/data/site';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';
import { ButtonLink } from '@/components/ui/button-link';

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-polriGold/20 bg-[#21140C]/95 text-white backdrop-blur">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-3 sm:min-h-20 sm:gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-polriGold bg-white shadow-gold sm:h-12 sm:w-12">
              <Image
                src="/images/logo-klinik-sespim-polri.jpeg"
                alt="Logo Klinik Pratama Sespim Polri"
                fill
                sizes="(min-width: 640px) 48px, 40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="min-w-0">
              <p className="max-w-[13rem] truncate text-xs font-black leading-tight sm:max-w-none sm:text-base">{site.name}</p>
              <p className="hidden text-xs font-semibold text-polriGold sm:block">{site.tagline}</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-3 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white',
                  pathname === item.href && 'bg-polriGold text-polriBlack hover:bg-polriGold hover:text-polriBlack'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="/login" variant="secondary">Login Internal</ButtonLink>
          </div>

          <button className="focus-ring shrink-0 rounded-full p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Buka menu navigasi">
            {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
          </button>
        </div>

        {open ? (
          <div className="border-t border-white/10 py-4 lg:hidden">
            <div className="grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-bold text-white/90 hover:bg-white/10">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-3xl bg-white/10 p-4">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-polriGold">Pelayanan</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {services.map((service) => (
                  <Link key={service.slug} href={service.href} onClick={() => setOpen(false)} className="rounded-2xl bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20">
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <ButtonLink href="/login" onClick={() => setOpen(false)} variant="secondary" className="w-full justify-center">
                Login Internal
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
