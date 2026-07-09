import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: 'Website Portal Klinik Pratama Sespim Polri berbasis Next.js dan Tailwind CSS.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
