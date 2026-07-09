'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';

export function FeedbackForm() {
  const [submittedName, setSubmittedName] = useState('');

  return (
    <Card className="bg-softGold/40">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Kolom Komentar</p>
          <h2 className="mt-3 text-2xl font-black text-polriBrown sm:text-3xl">Saran dan Masukan</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-700">
            Bagikan masukan untuk membantu peningkatan informasi dan layanan Klinik Pratama Sespim Polri.
          </p>
          {submittedName ? (
            <p className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-polriBrown">
              Terima kasih, {submittedName}. Saran dan masukan berhasil dicatat pada prototype front-end.
            </p>
          ) : null}
        </div>

        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const formData = new FormData(form);
            setSubmittedName(String(formData.get('name') || 'pengunjung'));
            form.reset();
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold">
              Nama
              <input
                name="name"
                required
                className="rounded-2xl border border-polriGold/30 bg-white px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              No WA
              <input
                name="whatsapp"
                type="tel"
                required
                className="rounded-2xl border border-polriGold/30 bg-white px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Email
              <input
                name="email"
                type="email"
                required
                className="rounded-2xl border border-polriGold/30 bg-white px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Alamat
              <input
                name="address"
                required
                className="rounded-2xl border border-polriGold/30 bg-white px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-bold">
            Saran dan Masukan
            <textarea
              name="feedback"
              rows={5}
              required
              className="rounded-2xl border border-polriGold/30 bg-white px-4 py-3 font-normal focus:border-polriGold focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="focus-ring min-h-12 rounded-full bg-polriGold px-6 py-4 text-sm font-black text-polriBlack shadow-gold hover:bg-polriYellow"
          >
            Kirim Saran
          </button>
        </form>
      </div>
    </Card>
  );
}
