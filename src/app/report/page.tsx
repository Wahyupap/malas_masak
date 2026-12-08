"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";

function ReportContent() {
  const searchParams = useSearchParams();
  const targetParam = searchParams.get("target") === "pemesan" ? "pemesan" : "chef";
  const { showToast } = useApp();

  const [target, setTarget] = useState<"chef" | "pemesan">(targetParam);
  const [category, setCategory] = useState<string>(
    targetParam === "chef"
      ? "Makanan tidak sesuai request"
      : "Pembayaran / konfirmasi tertahan"
  );
  const [details, setDetails] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [photoName, setPhotoName] = useState("Belum ada foto bukti");
  const [submitted, setSubmitted] = useState(false);

  const categories =
    target === "chef"
      ? [
          "Makanan tidak sesuai request",
          "Nota belanja tidak wajar",
          "Terlambat tanpa kabar",
          "Kebersihan makanan kurang",
        ]
      : [
          "Pembayaran / konfirmasi tertahan",
          "Pemesan tidak ada di kamar saat diantar",
          "Request tidak masuk akal / fiktif",
          "Komunikasi tidak sopan",
        ];

  const handleSwitchTarget = (next: "chef" | "pemesan") => {
    setTarget(next);
    setCategory(
      next === "chef"
        ? "Makanan tidak sesuai request"
        : "Pembayaran / konfirmasi tertahan"
    );
  };

  return (
    <main className="relative z-10 flex-1 w-full max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center gap-gutter-md">
        <Link
          href="/pesanan"
          aria-label="Kembali"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </Link>
        <div className="min-w-0">
          <h1 className="font-headline text-headline-md sm:text-headline-lg">Report Pelanggaran</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Laporanmu ditangani langsung oleh pengurus komunitas Seni Kuliner & Dorm PIB.
          </p>
        </div>
      </div>

      {submitted && (
        <div className="rounded-3xl bg-sage-soft border border-secondary p-4 sm:p-gutter-md flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">
            verified_user
          </span>
          <p className="font-label text-label-md text-on-secondary-container">
            Laporan terhadap {target === "chef" ? "Chef" : "Pemesan"} berhasil dicatat (#RPT-882). Dana escrow diamankan sementara investigasi berlangsung.
          </p>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          showToast("Laporan pelanggaran berhasil dikirim (#RPT-882).");
        }}
        className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
      >
        <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-surface-container-low border border-outline">
          <button
            type="button"
            onClick={() => handleSwitchTarget("chef")}
            className={`py-2.5 rounded-full font-label text-label-sm cursor-pointer ${
              target === "chef" ? "bg-error text-white" : "text-on-surface-variant"
            }`}
          >
            Laporkan Chef
          </button>
          <button
            type="button"
            onClick={() => handleSwitchTarget("pemesan")}
            className={`py-2.5 rounded-full font-label text-label-sm cursor-pointer ${
              target === "pemesan" ? "bg-error text-white" : "text-on-surface-variant"
            }`}
          >
            Laporkan Pemesan
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md">Kategori pelanggaran</span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  category === cat
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md">Detail kejadian</span>
          <textarea
            rows={4}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Tuliskan nomor pesanan (#MM-...) dan apa yang terjadi..."
            className="w-full px-gutter-md py-3 rounded-2xl border border-outline bg-surface-container-lowest font-body text-body-md focus:outline-none"
          />
        </label>

        <label className="rounded-2xl border-2 border-dashed border-outline p-4 flex items-center gap-gutter-sm cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setPhotoName(f.name);
              setPreviewUrl(URL.createObjectURL(f));
            }}
          />
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Preview bukti"
              className="w-12 h-12 rounded-xl object-cover border border-outline shrink-0"
            />
          ) : (
            <span className="w-11 h-11 rounded-xl bg-error-container text-error flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">
                add_a_photo
              </span>
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block font-label text-label-sm truncate">{photoName}</span>
            <span className="block font-body text-body-sm text-on-surface-variant">
              Foto makanan, nota, atau tangkapan layar chat
            </span>
          </span>
          <span className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline font-label text-label-sm shrink-0">
            Unggah
          </span>
        </label>

        <button
          type="submit"
          className="w-full py-3.5 rounded-full bg-error text-white font-headline text-label-lg cursor-pointer"
        >
          Kirim laporan pelanggaran
        </button>
      </form>
    </main>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto p-8 font-body">Memuat form laporan...</div>}>
      <ReportContent />
    </Suspense>
  );
}
