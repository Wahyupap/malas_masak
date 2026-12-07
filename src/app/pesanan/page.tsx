"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/AppContext";
import { SafeImg } from "@/components/BrandElements";

export default function PesananPage() {
  const { roleMode, showToast } = useApp();

  // Pemesan state
  const [received, setReceived] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"QRIS" | "E-wallet">("QRIS");

  // Koki state
  const [sourceTab, setSourceTab] = useState<"menu" | "bahan">("menu");
  const [kokiStage, setKokiStage] = useState<number>(2);

  // Inline dummy photo for Chef Gwen
  const imgGwen =
    "https://lh3.googleusercontent.com/aida/ALJJyrC0713OfeiO2n4JdJb0yiiCQq2YzpQSu4-uB456MgEVEGus_bpTnfyp0dUHLVLoGAZI7N93aB7O2OmQZJOvpkAU2785AWnGKa5fQVoU639bbLstufabWFDiU3yeGdnyvx0OJrd7WUzvJyC8LREa8P5q9V0MAwQbEOyDLrQl4hov_ZFvXUOnfaz3hLr9koW-M3MxrDdTUTf83PZNM4v3VgJoTDozC4T80DJxPtTvyLxe-e_Ia4Vr";

  if (roleMode === "koki") {
    const kokiSteps = [
      { label: "Orderan diterima", time: "18:50 WIB" },
      { label: sourceTab === "menu" ? "Menyiapkan menu" : "Cek bahan pemesan", time: "18:58 WIB" },
      { label: "Sedang dimasak", time: "19:05 WIB" },
      { label: "Diantar ke kamar", time: kokiStage >= 4 ? "Selesai diantar" : "Menunggu pengantaran" },
    ];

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
              <h1 className="font-headline text-headline-lg">Orderan Aktif #MM-204</h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Nasi goreng kampung · Antar ke Asrama Melati B108
              </p>
            </div>
          </div>
          <div className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
            <button
              type="button"
              onClick={() => setSourceTab("menu")}
              className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
                sourceTab === "menu"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Menu chef sendiri
            </button>
            <button
              type="button"
              onClick={() => setSourceTab("bahan")}
              className={`px-4 py-2 rounded-full font-label text-label-sm cursor-pointer ${
                sourceTab === "bahan"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Bahan dari pemesan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm">Progres memasak</h2>
              <ol className="flex flex-col gap-gutter-md">
                {kokiSteps.map((s, idx) => {
                  const stepNum = idx + 1;
                  const done = kokiStage >= stepNum;
                  return (
                    <li key={s.label} className="flex items-start gap-gutter-md">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-label text-label-sm ${
                          done
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-low text-on-surface-variant border border-outline"
                        }`}
                      >
                        {done ? (
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            check
                          </span>
                        ) : (
                          stepNum
                        )}
                      </div>
                      <div className="flex-1 flex items-center justify-between border-b border-outline-variant pb-3">
                        <span className="font-title text-title-md">{s.label}</span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {s.time}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap gap-gutter-sm pt-2">
                <button
                  type="button"
                  disabled={kokiStage >= 3}
                  onClick={() => {
                    setKokiStage(3);
                    showToast("Status #MM-204 diperbarui: Siap diantar.");
                  }}
                  className="flex-1 py-3 px-4 rounded-full bg-primary text-on-primary font-label text-label-md disabled:opacity-50 cursor-pointer"
                >
                  {kokiStage >= 3 ? "Sudah siap diantar ✓" : "Siap diantar"}
                </button>
                <button
                  type="button"
                  disabled={kokiStage >= 4}
                  onClick={() => {
                    setKokiStage(4);
                    showToast("Pesanan #MM-204 ditandai sudah diantar ke kamar!");
                  }}
                  className="flex-1 py-3 px-4 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-md disabled:opacity-50 cursor-pointer"
                >
                  {kokiStage >= 4 ? "Sudah diantar ✓" : "Tandai sudah diantar"}
                </button>
              </div>
            </section>

            {/* PEMESAN CARD */}
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-14 h-14 rounded-full bg-sage-soft text-secondary font-headline text-headline-sm flex items-center justify-center shrink-0">
                  SA
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-sage-soft text-secondary font-label text-label-sm">
                    Pemesan
                  </span>
                  <h2 className="font-title text-title-lg mt-1">Salsa</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">Asrama Melati · Kamar B108</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-gutter-xs">
                <Link
                  href="/report?target=pemesan"
                  className="px-gutter-md py-2.5 rounded-full border border-outline text-error font-label text-label-sm hover:bg-error-container"
                >
                  Lapor Pemesan
                </Link>
                <a
                  href="https://wa.me/6281234567810?text=Halo%20Salsa%2C%20pesanan%20%23MM-204%20lagi%20aku%20masak%20ya!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm hover:brightness-110"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  Chat WhatsApp
                </a>
              </div>
            </section>

            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm">
              <h3 className="font-title text-title-md mb-2">Catatan pesanan</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {sourceTab === "menu"
                  ? "Tidak pedas, tambah telur mata sapi setengah matang, tanpa kerupuk."
                  : "Pemesan sudah menitipkan 2 butir telur, seikat sawi, dan nasi di lobi Melati lantai 1."}
              </p>
            </article>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-koki-espresso text-surface-container-lowest rounded-3xl p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">Yang kamu terima</h2>
            <div className="bg-white/10 rounded-2xl p-gutter-md flex flex-col gap-2 font-body text-body-md">
              <div className="flex justify-between">
                <span>{sourceTab === "menu" ? "Harga menu (1 porsi)" : "Upah masak"}</span>
                <span className="tabular-nums">{sourceTab === "menu" ? "Rp 18.000" : "Rp 15.000"}</span>
              </div>
              <div className="flex justify-between">
                <span>Bonus poin koki</span>
                <span className="tabular-nums text-primary-container">+15 Poin</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/15 font-title text-title-md">
                <span>Total bersih ke saldo</span>
                <span className="tabular-nums text-primary">
                  {sourceTab === "menu" ? "Rp 18.000" : "Rp 15.000"}
                </span>
              </div>
            </div>
            <p className="font-body text-body-sm text-primary-container/80 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                lock
              </span>
              Dana escrow otomatis masuk ke saldo koki begitu Salsa menekan konfirmasi terima.
            </p>
          </aside>
        </div>
      </main>
    );
  }

  // PEMESAN ORDER VIEW
  const pemesanSteps = [
    { label: "Dipesan", time: "18:45 WIB", done: true },
    { label: "Koki terima", time: "18:50 WIB", done: true },
    { label: "Sedang dimasak", time: "19:05 WIB", done: true },
    { label: "Diantar ke kamar", time: received ? "19:28 WIB" : "Estimasi 19:30 WIB", done: received },
  ];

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
            <h1 className="font-headline text-headline-lg">Pesanan aktif #MM-204</h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Nasi goreng kampung + telur mata sapi · Asrama Melati B105
            </p>
          </div>
        </div>
        <Link
          href="/pesanan/detail"
          className="px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm hover:bg-surface-container-low"
        >
          Lihat request #MM-208 (3 pelamar)
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <section className="bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm">
            <h2 className="font-headline text-headline-sm mb-gutter-md">Status pesanan</h2>
            <ol className="flex flex-col gap-gutter-md">
              {pemesanSteps.map((step, idx) => (
                <li key={step.label} className="flex items-start gap-gutter-md">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-label text-label-sm ${
                      step.done
                        ? "bg-secondary text-on-secondary"
                        : "bg-surface-container-low text-on-surface-variant border border-outline"
                    }`}
                  >
                    {step.done ? (
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        check
                      </span>
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <div className="flex-1 flex items-center justify-between border-b border-outline-variant pb-3">
                    <span className="font-title text-title-md">{step.label}</span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {step.time}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-secondary-container text-on-secondary-container rounded-3xl p-gutter-lg shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <SafeImg
                src={imgGwen}
                alt="Foto Gwen"
                fallbackText="GW"
                className="w-16 h-16 rounded-full object-cover border-2 border-surface-container-lowest shrink-0"
              />
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-sm">
                  Koki aktif
                </span>
                <h2 className="font-title text-title-lg mt-1">Gwen</h2>
                <p className="font-body text-body-sm">5.0 ★ · Asrama Melati · 31 pesanan selesai</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-gutter-xs">
              <Link
                href="/report?target=chef"
                className="px-gutter-md py-2.5 rounded-full bg-surface-container-lowest text-error border border-outline font-label text-label-sm hover:bg-error-container"
              >
                Lapor Chef
              </Link>
              <a
                href="https://wa.me/6281234567802?text=Halo%20Gwen%2C%20bagaimana%20status%20pesanan%20%23MM-204%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm hover:brightness-110"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                Chat WhatsApp
              </a>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline rounded-3xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan & nota belanja</h2>
          <div className="rounded-2xl bg-surface-container-low p-gutter-md flex flex-col gap-2 font-body text-body-md">
            <div className="flex justify-between">
              <span>Upah koki</span>
              <span className="tabular-nums">Rp 15.000</span>
            </div>
            <div className="flex justify-between">
              <span>Nota bahan (belanja koki)</span>
              <span className="tabular-nums">Rp 18.500</span>
            </div>
            <div className="flex justify-between">
              <span>Biaya layanan & pajak</span>
              <span className="tabular-nums">Rp 2.000</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline font-title text-title-md">
              <span>Total dibayar</span>
              <span className="tabular-nums">Rp 35.500</span>
            </div>
          </div>

          <div className="rounded-2xl border border-outline p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm">Nota Indomaret Dorm PIB · Rp 18.500</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-sage-soft text-secondary font-label text-[11px]">
              Terverifikasi
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface-variant">Metode pembayaran</span>
            <div className="flex gap-2">
              {(["QRIS", "E-wallet"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPaymentMethod(m)}
                  className={`flex-1 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                    paymentMethod === m
                      ? "bg-secondary text-on-secondary border-secondary"
                      : "bg-surface-container-lowest border-outline text-on-surface"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setReceived(true);
              showToast("Pesanan #MM-204 selesai! Dana escrow sudah diteruskan ke Gwen.");
            }}
            disabled={received}
            className={`w-full py-3.5 rounded-full font-headline text-label-lg cursor-pointer ${
              received
                ? "bg-sage-soft text-secondary"
                : "bg-primary text-on-primary shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)]"
            }`}
          >
            {received ? "Pesanan selesai · Dana escrow cair ✓" : "Pesanan sudah diterima"}
          </button>
        </aside>
      </div>
    </main>
  );
}
