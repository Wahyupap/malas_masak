"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { formatRp } from "@/components/BrandElements";

function KonfirmasiContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code") || "#MM-208";
  const { showToast } = useApp();

  // Inline dummy order options for chef confirmation
  const orders = [
    {
      orderCode: "#MM-208",
      title: "Nasi telur dadar krispi & sambal terasi",
      customerName: "Salsa",
      dorm: "Asrama Melati",
      room: "B204",
      timeLabel: "Secepatnya",
      wage: 15000,
      notes: "Telur dadar digoreng garing, sambal terasi dipisah, nasi hangat porsi sedang.",
    },
    {
      orderCode: "#MM-209",
      title: "Sup ayam jahe hangat, tanpa micin",
      customerName: "Rizky",
      dorm: "Asrama Anggrek",
      room: "A112",
      timeLabel: "19:30 WIB",
      wage: 18000,
      notes: "Jahe agak banyak untuk hangat di badan, tanpa penyedap rasa tambahan.",
    },
  ];

  const request = orders.find((o) => o.orderCode === codeParam) || orders[0];

  const [eta, setEta] = useState("20 menit");
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectReason, setRejectReason] = useState("Stok bahan sedang habis");
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-center gap-gutter-md">
          <Link
            href={`/pesanan/detail?code=${encodeURIComponent(request.orderCode)}`}
            aria-label="Kembali"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <h1 className="font-headline text-headline-lg">
              Konfirmasi Pesanan {request.orderCode}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Pastikan kesiapan bahan & waktumu sebelum mulai memasak.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            timer
          </span>
          Konfirmasi dalam 12:40
        </span>
      </div>

      {statusBanner && (
        <div className="rounded-3xl bg-sage-soft border border-secondary p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
          <p className="font-title text-title-md text-on-secondary-container">{statusBanner}</p>
          <Link
            href="/pesanan"
            className="px-gutter-md py-2 rounded-full bg-secondary text-on-secondary font-label text-label-sm"
          >
            Masuk ke Orderan Aktif
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">{request.title}</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Pemesan: <strong>{request.customerName}</strong> ({request.dorm} · {request.room})
            </p>
            <p className="font-body text-body-md bg-surface-container-low rounded-2xl p-gutter-md">
              {request.notes}
            </p>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                Dana sebesar {formatRp(request.wage)} sudah terkunci di escrow
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                Jadwal antar: {request.timeLabel}
              </li>
            </ul>
          </article>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-koki-espresso text-surface-container-lowest rounded-3xl p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Konfirmasi mulai masak</h2>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-primary-container">
              Estimasi waktu selesai
            </span>
            <select
              value={eta}
              onChange={(e) => setEta(e.target.value)}
              className="w-full px-gutter-md py-3 rounded-full bg-surface-container-lowest text-on-surface font-body text-body-md focus:outline-none"
            >
              <option>15 menit</option>
              <option>20 menit</option>
              <option>30 menit</option>
              <option>45 menit</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setStatusBanner(
                `Orderan ${request.orderCode} dikonfirmasi! Estimasi siap dalam ${eta}.`
              );
              showToast(`Mulai memasak ${request.orderCode}!`);
            }}
            className="w-full py-3.5 rounded-full bg-primary text-on-primary font-headline text-label-lg cursor-pointer hover:brightness-105"
          >
            Konfirmasi & Lakukan Pesanan
          </button>

          <button
            type="button"
            onClick={() => setShowRejectBox((s) => !s)}
            className="w-full py-3 rounded-full border border-white/25 text-primary-container font-label text-label-md hover:bg-white/10 cursor-pointer"
          >
            Tolak Pesanan
          </button>

          {showRejectBox && (
            <div className="rounded-2xl bg-white/10 p-gutter-md flex flex-col gap-2.5">
              <p className="font-label text-label-sm text-primary-container">
                Pilih alasan penolakan:
              </p>
              {[
                "Stok bahan sedang habis",
                "Sedang penuh / jadwal bentrok",
                "Di luar jam masak",
              ].map((reason) => (
                <label key={reason} className="flex items-center gap-2 font-body text-body-sm cursor-pointer">
                  <input
                    type="radio"
                    name="reject-reason"
                    checked={rejectReason === reason}
                    onChange={() => setRejectReason(reason)}
                  />
                  <span>{reason}</span>
                </label>
              ))}
              <button
                type="button"
                onClick={() => {
                  showToast(`Pesanan ditolak (${rejectReason}).`);
                  router.push("/");
                }}
                className="mt-1 py-2.5 rounded-full bg-error text-white font-label text-label-sm cursor-pointer"
              >
                Kirim Penolakan
              </button>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

export default function KonfirmasiPesananPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-8 font-body">Memuat konfirmasi pesanan...</div>}>
      <KonfirmasiContent />
    </Suspense>
  );
}
