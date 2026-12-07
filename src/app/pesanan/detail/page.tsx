"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { SafeImg, formatRp } from "@/components/BrandElements";

function DetailPesananContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code") || "#MM-208";
  const modeParam = searchParams.get("mode");
  const chefParam = searchParams.get("chef") || "Daniel";

  const { roleMode, showToast } = useApp();

  // Inline dummy data for order details
  const dummyOrders = [
    {
      orderCode: "#MM-208",
      title: "Nasi telur dadar krispi & sambal terasi",
      category: "Nasi & lauk",
      timeLabel: "Secepatnya",
      dorm: "Asrama Melati",
      room: "B204",
      bahanMode: "Koki belanja",
      notes: "Telur dadar digoreng garing, sambal terasi dipisah, nasi hangat porsi sedang.",
      wage: 15000,
      icon: "rice_bowl",
      customerName: "Salsa",
      customerInitials: "SA",
      customerWa: "6281234567810",
    },
    {
      orderCode: "#MM-209",
      title: "Sup ayam jahe hangat, tanpa micin",
      category: "Mie & sup",
      timeLabel: "19:30 WIB",
      dorm: "Asrama Anggrek",
      room: "A112",
      bahanMode: "Bahan tersedia",
      notes: "Jahe agak banyak untuk hangat di badan, tanpa penyedap rasa tambahan.",
      wage: 18000,
      icon: "ramen_dining",
      customerName: "Rizky",
      customerInitials: "RZ",
      customerWa: "6281234567830",
    },
    {
      orderCode: "#MM-210",
      title: "Pisang goreng keju cokelat 2 porsi",
      category: "Camilan",
      timeLabel: "Secepatnya",
      dorm: "Asrama Melati",
      room: "B308",
      bahanMode: "Koki belanja",
      notes: "Topping cokelat dan keju parut dipisah di wadah kecil.",
      wage: 12000,
      icon: "bakery_dining",
      customerName: "Tari",
      customerInitials: "TR",
      customerWa: "6281234567831",
    },
  ];

  const activeOrder =
    dummyOrders.find((o) => o.orderCode === codeParam) || dummyOrders[0];

  const [pemesanTab, setPemesanTab] = useState<"publik" | "tertentu">(
    modeParam === "tertentu" ? "tertentu" : "publik"
  );
  const [kokiTab, setKokiTab] = useState<"publik" | "direct">("publik");
  const [cancelled, setCancelled] = useState(false);

  const imgDanielAlt =
    "https://lh3.googleusercontent.com/aida/ALJJyrDIW-4Zchrfyn2UVXR_Kn4-aYu8S6i_1gCTPaWKiNk0y0G0RdG0E6sONl9gvRIGweMmYQ-0YWxc9TApJajbJqk7cfwWxpFwd3iigRNwxu3kFPPxJDZMJycuFD1Eg6kMY_Mb9ciKgrobl7OaIHhpYFZuZXGohREFSlyAmal1kLpgSRWiOTwY3fQ58cFPrVBoAp7r262Gb2HipL_MbuTqzf1GB_JczWd1Cee2nO28UiCHdmEjaoaRCw";

  if (roleMode === "koki") {
    return (
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-gutter-xl pb-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md flex-wrap">
          <div className="flex items-center gap-gutter-md">
            <Link
              href="/"
              aria-label="Kembali"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <div>
              <h1 className="font-headline text-headline-lg">
                Detail Orderan {activeOrder.orderCode}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Tinjau permintaan pemesan sebelum mengambil orderan.
              </p>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
            <button
              type="button"
              onClick={() => setKokiTab("publik")}
              className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
                kokiTab === "publik"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Orderan Publik
            </button>
            <button
              type="button"
              onClick={() => setKokiTab("direct")}
              className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
                kokiTab === "direct"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Ditujukan ke Kamu
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-16 h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[34px]" aria-hidden="true">
                    {activeOrder.icon}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label text-label-sm">
                      {activeOrder.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      {kokiTab === "publik" ? "Request Terbuka" : "Request Khusus Daniel"}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md mt-2">{activeOrder.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    {activeOrder.dorm} · Kamar {activeOrder.room} · {activeOrder.timeLabel} ·{" "}
                    {activeOrder.bahanMode}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-surface-container-low p-gutter-md">
                <p className="font-label text-label-sm text-on-surface-variant mb-1">
                  Catatan pemesan
                </p>
                <p className="font-body text-body-md">{activeOrder.notes}</p>
              </div>

              <div className="flex flex-col gap-2">
                <p className="font-label text-label-md">Checklist sebelum ambil:</p>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                      check_circle
                    </span>
                    Jarak antar hanya ~3 menit jalan kaki di area Dorm PIB
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[18px]" aria-hidden="true">
                      check_circle
                    </span>
                    {activeOrder.bahanMode === "Koki belanja"
                      ? "Siapkan foto struk/nota belanja untuk klaim ganti biaya bahan"
                      : "Bahan sudah disiapkan pemesan"}
                  </li>
                </ul>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-sage-soft text-secondary font-headline text-title-lg flex items-center justify-center">
                  {activeOrder.customerInitials}
                </div>
                <div>
                  <p className="font-title text-title-md">{activeOrder.customerName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeOrder.dorm} · Kamar {activeOrder.room} · 0 Flag
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/${activeOrder.customerWa}?text=Halo%20${activeOrder.customerName}%2C%20aku%20tertarik%20masakin%20${encodeURIComponent(
                  activeOrder.orderCode
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-2 rounded-full bg-secondary text-on-secondary font-label text-label-sm"
              >
                Chat WA
              </a>
            </article>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-koki-espresso text-surface-container-lowest rounded-3xl p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">Estimasi pendapatan</h2>
            <div className="bg-white/10 rounded-2xl p-gutter-md flex flex-col gap-2">
              <div className="flex justify-between font-body text-body-md">
                <span>Upah koki bersih</span>
                <span className="font-headline text-headline-sm text-primary tabular-nums">
                  {formatRp(activeOrder.wage)}
                </span>
              </div>
              <div className="flex justify-between font-body text-body-sm text-primary-container/80">
                <span>Bonus poin</span>
                <span>+15 Poin Koki</span>
              </div>
            </div>
            <Link
              href={`/pesanan/konfirmasi?code=${encodeURIComponent(activeOrder.orderCode)}`}
              className="w-full py-3.5 rounded-full bg-primary text-on-primary font-headline text-label-lg text-center hover:brightness-105"
            >
              {kokiTab === "publik" ? "Ambil orderan ini" : "Terima pesanan"}
            </Link>
            <button
              type="button"
              onClick={() => {
                showToast(`Orderan ${activeOrder.orderCode} dilewati.`);
                router.push("/");
              }}
              className="w-full py-3 rounded-full border border-white/25 text-primary-container font-label text-label-md hover:bg-white/10 cursor-pointer"
            >
              Tolak pesanan
            </button>
          </aside>
        </div>
      </main>
    );
  }

  // PEMESAN ORDER DETAIL
  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-center gap-gutter-md">
          <Link
            href="/pesanan"
            aria-label="Kembali"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <h1 className="font-headline text-headline-lg">
              Detail Pesanan {activeOrder.orderCode}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Pantau status request dan pilih koki pelamar.
            </p>
          </div>
        </div>
        <div className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
          <button
            type="button"
            onClick={() => setPemesanTab("publik")}
            className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
              pemesanTab === "publik"
                ? "bg-secondary text-on-secondary"
                : "text-on-surface-variant"
            }`}
          >
            Request Publik
          </button>
          <button
            type="button"
            onClick={() => setPemesanTab("tertentu")}
            className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
              pemesanTab === "tertentu"
                ? "bg-secondary text-on-secondary"
                : "text-on-surface-variant"
            }`}
          >
            Chef Ditentukan ({chefParam})
          </button>
        </div>
      </div>

      {cancelled && (
        <div className="rounded-3xl bg-error-container text-error p-gutter-md font-label text-label-md">
          Pesanan {activeOrder.orderCode} dibatalkan. Dana escrow dikembalikan ke saldo pemesan.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  {pemesanTab === "publik"
                    ? "Menunggu persetujuanmu"
                    : `Menunggu konfirmasi ${chefParam}`}
                </span>
                <h2 className="font-headline text-headline-md mt-2">{activeOrder.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {activeOrder.dorm} · Kamar {activeOrder.room} · {activeOrder.timeLabel} ·{" "}
                  {activeOrder.bahanMode}
                </p>
              </div>
              <span className="w-14 h-14 rounded-2xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                  {activeOrder.icon}
                </span>
              </span>
            </div>
            <p className="font-body text-body-md bg-surface-container-low rounded-2xl p-gutter-md">
              <strong>Catatan:</strong> {activeOrder.notes}
            </p>
          </article>

          <section className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm">
            <h3 className="font-title text-title-md mb-gutter-md">Progres request</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm text-center">
              {[
                { name: "Request dibuat", active: true },
                {
                  name: pemesanTab === "publik" ? "3 chef melamar" : `Dikirim ke ${chefParam}`,
                  active: true,
                },
                { name: "Proses masak", active: false },
                { name: "Tiba di kamar", active: false },
              ].map((st, idx) => (
                <div
                  key={st.name}
                  className={`rounded-2xl p-3 border ${
                    st.active
                      ? "bg-sage-soft border-secondary/40 text-on-secondary-container"
                      : "bg-surface-container-low/60 border-outline text-on-surface-variant"
                  }`}
                >
                  <p className="font-label text-label-sm">Tahap {idx + 1}</p>
                  <p className="font-title text-label-md mt-0.5">{st.name}</p>
                </div>
              ))}
            </div>
          </section>

          {pemesanTab === "publik" ? (
            <section className="bg-sage-soft border border-secondary/30 rounded-3xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-title text-title-lg text-on-secondary-container">
                  3 koki sudah melamar untuk masak!
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Daniel, Raka, dan Nadia siap memasak pesananmu sekarang.
                </p>
              </div>
              <Link
                href="/pesanan/approve-chef"
                className="px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-headline text-label-md shadow-sm whitespace-nowrap"
              >
                Pilih & Approve Chef
              </Link>
            </section>
          ) : (
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <SafeImg
                  src={imgDanielAlt}
                  alt={`Foto ${chefParam}`}
                  fallbackText={chefParam.slice(0, 2).toUpperCase()}
                  className="w-12 h-12 rounded-full object-cover border border-secondary"
                />
                <div>
                  <p className="font-title text-title-md">Chef {chefParam}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    4.9 ★ · Spesialis Nasi & tumisan
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/6281234567801"
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm"
              >
                Chat WA
              </a>
            </section>
          )}
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-secondary-container text-on-secondary-container rounded-3xl p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan biaya</h2>
          <div className="bg-white/30 rounded-2xl p-gutter-md flex flex-col gap-1.5 font-body text-body-md">
            <div className="flex justify-between">
              <span>Upah koki</span>
              <span className="tabular-nums">{formatRp(activeOrder.wage)}</span>
            </div>
            <div className="flex justify-between">
              <span>Pajak unggah request</span>
              <span className="tabular-nums">Rp 500</span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-secondary/30 font-title text-title-md">
              <span>Total ditahan escrow</span>
              <span className="tabular-nums">{formatRp(activeOrder.wage + 500)}</span>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <Link
              href="/buat-request"
              className="w-full py-3 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container-low text-center"
            >
              Ubah detail request
            </Link>
            <button
              type="button"
              onClick={() => {
                setCancelled(true);
                showToast(`Pesanan ${activeOrder.orderCode} dibatalkan.`);
              }}
              className="w-full py-3 rounded-full border border-error/40 text-error bg-surface-container-lowest/70 font-label text-label-md hover:bg-error-container cursor-pointer"
            >
              Batalkan pesanan
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function DetailPesananPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-8 font-body">Memuat detail pesanan...</div>}>
      <DetailPesananContent />
    </Suspense>
  );
}
