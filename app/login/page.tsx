'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { site } from '@/data/site';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert('Login berhasil! (Prototype Mode)');
    router.push('/');
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center bg-polriMaroon py-12">
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#C9A227_1px,transparent_1px)] [background-size:16px_16px]" />
      <Container className="relative flex justify-center">
        <Card className="w-full max-w-md border border-polriGold/20 p-8 shadow-soft">
          <div className="text-center">
            <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border-4 border-polriGold bg-white shadow-gold">
              <Image
                src="/images/logo-klinik-sespim-polri.jpeg"
                alt="Logo Klinik Pratama Sespim Polri"
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <h1 className="mt-6 text-2xl font-black text-polriBrown">Login Internal</h1>
            <p className="mt-2 text-sm text-zinc-500">Portal khusus staf medis dan personel Klinik Sespim Polri</p>
          </div>

          <form className="mt-8 grid gap-4" onSubmit={handleLogin}>
            <label className="grid gap-2 text-sm font-bold text-polriBrown">
              NRP / Username
              <input
                type="text"
                placeholder="Masukkan NRP atau Username"
                required
                className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-polriBrown">
              Kata Sandi
              <input
                type="password"
                placeholder="Masukkan kata sandi"
                required
                className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="focus-ring mt-2 min-h-12 rounded-full bg-polriGold px-6 py-4 text-sm font-black text-polriBlack shadow-gold hover:bg-polriYellow"
            >
              Masuk Aplikasi
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-zinc-400">
            Halaman login ini adalah prototype antarmuka. Hubungi administrator SIM-Klinik untuk akses credentials.
          </p>
        </Card>
      </Container>
    </section>
  );
}
