"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/AppContext";

export default function AppealFlagPage() {
  const { showToast } = useApp();
  const [reason, setReason] = useState("Nota belanja bahan sesuai harga warung");
  const [explanation, setExplanation] = useState("");
  const [proofName, setProofName] = useState("Belum ada bukti diunggah");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center gap-gutter-md">
        <Link
          href="/profil"
          aria-label="Kembali"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <div className="min-w-0">
          <h1 className="font-headline text-headline-md sm:text-headline-lg">Appeal Flag</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Ajukan klarifikasi jika menurutmu ada flag yang tidak sesuai fakta lapangan.
          </p>
        </div>
      </div>

      {submitted && (
        <div className="rounded-3xl bg-sage-soft border border-secondary p-4 sm:p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">
            check_circle
          </span>
          <p className="font-label text-label-md text-on-secondary-container">
            Banding berhasil dikirim ke tim moderator Dorm PIB. Hasil akan keluar maksimal 1x24 jam.
          </p>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          showToast("Pengajuan banding berhasil dikirim!");
        }}
        className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
      >
        <div className="rounded-2xl bg-sage-soft/70 p-3.5 sm:p-gutter-md flex items-center justify-between gap-2 flex-wrap">
          <span className="font-label text-label-md">Status akun saat ini</span>
          <span className="px-3 py-1 rounded-full bg-secondary text-on-secondary font-label text-label-sm">
            0 Flag Aktif · Bersih
          </span>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md">Kategori banding</span>
          <select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest font-body text-body-md focus:outline-none"
          >
            <option>Nota belanja bahan sesuai harga warung</option>
            <option>Keterlambatan karena kondisi asrama / hujan</option>
            <option>Kesalahpahaman catatan porsi / alergi</option>
            <option>Lainnya</option>
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md">Kronologi singkat</span>
          <textarea
            rows={4}
            required
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Jelaskan kronologi kejadian atau lampirkan nomor pesanan terkait (#MM-...)..."
            className="w-full px-gutter-md py-3 rounded-2xl border border-outline bg-surface-container-lowest font-body text-body-md focus:outline-none"
          />
        </label>

        <label className="rounded-2xl border-2 border-dashed border-outline p-4 flex items-center justify-between gap-gutter-sm cursor-pointer">
          <input
            type="file"
            accept="image/*,.pdf"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setProofName(f.name);
            }}
          />
          <span className="font-body text-body-sm text-on-surface-variant truncate">{proofName}</span>
          <span className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline font-label text-label-sm shrink-0">
            Unggah Bukti
          </span>
        </label>

        <button
          type="submit"
          className="w-full py-3.5 rounded-full bg-primary text-on-primary font-headline text-label-lg cursor-pointer"
        >
          Kirim pengajuan banding
        </button>
      </form>
    </main>
  );
}
