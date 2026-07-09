import Link from 'next/link';
import Image from 'next/image';
import { navItems, services, site } from '@/data/site';
import { Container } from '@/components/ui/container';

export function Footer() {
  return (
    <footer className="bg-polriBlack text-white">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-polriGold bg-white shadow-gold">
                <Image
                  src="/images/logo-klinik-sespim-polri.jpeg"
                  alt="Logo Klinik Pratama Sespim Polri"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-black text-white">{site.name}</p>
                <p className="text-sm font-semibold text-polriGold">{site.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/70">{site.address}</p>
          </div>
          <div>
            <h3 className="font-black text-polriGold">Menu Utama</h3>
            <div className="mt-4 grid gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-white/70 hover:text-polriGold">{item.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-black text-polriGold">Pelayanan</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {services.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-white/70 hover:text-polriGold">{item.title}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">{site.copyright}</div>
      </Container>
    </footer>
  );
}
