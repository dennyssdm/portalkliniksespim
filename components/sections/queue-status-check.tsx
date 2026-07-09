'use client';

import { useState } from 'react';

function normalizeQueueNumber(value: string) {
  return value.trim().toUpperCase();
}

function getDummyQueueStatus(queueNumber: string) {
  const sequence = Number(queueNumber.replace('KPS-', ''));
  const remaining = (sequence % 5) + 1;

  return {
    status: sequence % 2 === 0 ? 'Menunggu verifikasi petugas' : 'Menunggu panggilan layanan',
    remaining,
  };
}

export function QueueStatusCheck({ initialQueueNumber = '' }: { initialQueueNumber?: string }) {
  const [queueNumber, setQueueNumber] = useState(normalizeQueueNumber(initialQueueNumber));
  const [result, setResult] = useState<{ queueNumber: string; status: string; remaining: number } | null>(null);
  const [error, setError] = useState('');

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const normalized = normalizeQueueNumber(queueNumber);

        if (!/^KPS-\d{3}$/.test(normalized)) {
          setResult(null);
          setError('Masukkan nomor antrian dengan format KPS-000.');
          return;
        }

        const dummyStatus = getDummyQueueStatus(normalized);
        setQueueNumber(normalized);
        setError('');
        setResult({ queueNumber: normalized, ...dummyStatus });
      }}
    >
      <label className="grid max-w-xl gap-2 text-sm font-bold">
        Masukkan Nomor Antrian
        <input
          value={queueNumber}
          onChange={(event) => setQueueNumber(event.target.value)}
          placeholder="Contoh: KPS-017"
          className="rounded-2xl border border-zinc-200 px-4 py-3 font-normal uppercase focus:border-polriGold focus:outline-none"
        />
      </label>
      <button className="focus-ring min-h-11 w-full rounded-full bg-polriBrown px-6 py-3 text-sm font-black text-white hover:bg-polriMaroon sm:w-fit">Cek Status</button>

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-emergencyRed">{error}</p> : null}

      {result ? (
        <div className="rounded-3xl border border-polriGold/30 bg-softGold/60 p-5">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-polriGold">Status Simulasi</p>
          <h2 className="mt-3 text-2xl font-black text-polriBrown">{result.queueNumber}</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-700">{result.status}. Perkiraan antrian sebelum Anda: {result.remaining} pasien.</p>
        </div>
      ) : null}

      <p className="text-sm leading-7 text-zinc-700">Status ini bersifat dummy untuk prototype front-end. Status real-time membutuhkan integrasi backend dan database.</p>
    </form>
  );
}
