import Image from 'next/image';
import { FeedbackForm } from '@/components/sections/feedback-form';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { site } from '@/data/site';

export default function KontakPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-polriBrown text-white">
        <Image
          src="/images/kontak-hero-mobile-logo-bg.png"
          alt="Area resepsionis klinik modern untuk halaman kontak"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/78 to-polriBrown/24" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/82 via-polriBlack/12 to-transparent" />
        <Container className="relative grid min-h-[430px] items-center gap-8 py-12 sm:min-h-[470px] sm:py-14 lg:min-h-[490px] lg:grid-cols-[1fr_0.58fr]">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Kontak Klinik</p>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Terhubung dengan Klinik Pratama Sespim Polri</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-white/84 sm:text-lg">
              Akses alamat, jam operasional, dan kanal koordinasi pelayanan untuk kebutuhan kunjungan klinik.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/antrian/daftar">Daftar Antrian</ButtonLink>
              <ButtonLink href="/pelayanan" variant="ghost">Lihat Pelayanan</ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[19rem] justify-center lg:justify-end">
            <div className="absolute inset-x-8 bottom-4 top-12 rounded-full bg-polriGold/25 blur-3xl" />
            <div className="relative rounded-[2.1rem] border border-white/18 bg-white/12 p-2 shadow-[0_28px_70px_rgba(0,0,0,0.36)] backdrop-blur-md">
              <div className="aspect-[9/16.5] w-[min(62vw,14rem)] rounded-[1.8rem] border-[7px] border-polriBlack bg-polriBlack sm:w-56">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[1.3rem] bg-white text-polriBlack">
                  <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-polriBlack" />
                  <div className="bg-polriBrown px-4 pb-5 pt-8 text-white">
                    <p className="text-[0.65rem] font-black uppercase tracking-[0.18em] text-polriGold">Kontak Klinik</p>
                    <p className="mt-2 text-sm font-bold leading-tight text-white/92">Klinik Pratama Sespim Polri</p>
                  </div>
                  <div className="grid flex-1 place-items-center bg-gradient-to-b from-softGold via-white to-softBrown px-5 py-6 text-center">
                    <div>
                      <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-polriGold bg-white shadow-gold">
                        <Image
                          src="/images/logo-klinik-sespim-polri.jpeg"
                          alt="Logo Klinik Pratama Sespim Polri"
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-polriGold">Sahabat Menuju Sehat</p>
                      <p className="mt-2 text-lg font-black leading-tight text-polriBrown">Layanan Kontak</p>
                    </div>
                  </div>
                  <div className="grid gap-2 bg-white px-4 py-4">
                    <div className="rounded-2xl bg-softBrown px-3 py-2">
                      <p className="text-[0.62rem] font-black uppercase tracking-[0.16em] text-polriBrown/60">Alamat</p>
                      <p className="mt-1 line-clamp-1 text-xs font-bold text-polriBrown">Jalan Maribaya No.53</p>
                    </div>
                    <div className="rounded-2xl bg-polriGold px-3 py-2 text-center text-xs font-black text-polriBlack">Daftar Antrian</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Card>
            <h2 className="text-2xl font-black text-polriBrown">Hubungi Kami</h2>
            <div className="mt-6 grid gap-4 text-sm leading-7 text-zinc-700">
              <p><strong>Alamat:</strong><br />{site.address}</p>
              <p><strong>Telepon/WhatsApp:</strong><br />{site.phone}</p>
              <p><strong>Email:</strong><br />{site.email}</p>
              <p><strong>Jam Operasional:</strong><br />{site.operationalHours}</p>
            </div>
          </Card>
          <Card>
            <h2 className="text-2xl font-black text-polriBrown">Peta Lokasi</h2>
            <div className="mt-6 overflow-hidden rounded-3xl border border-polriGold/20 shadow-soft">
              <iframe
                src="https://maps.google.com/maps?q=-6.818833199438081,107.6337062346669&t=&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Klinik Pratama Sespim Polri"
                className="w-full"
              ></iframe>
            </div>
          </Card>
          <div className="lg:col-span-2">
            <FeedbackForm />
          </div>
        </Container>
      </section>
    </>
  );
}
