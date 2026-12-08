"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { SafeImg, formatRp } from "@/components/BrandElements";

function DetailPesananContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code");
  const modeParam = searchParams.get("mode");
  const chefParam = searchParams.get("chef");

  const {
    roleMode,
    showToast,
    requests,
    getOrderByCode,
    cancelRequest,
    setSelectedOrderCode,
  } = useApp();

  const activeOrder = getOrderByCode(codeParam);
  const displayChef = chefParam || activeOrder.approvedChef || activeOrder.selectedChef || "Daniel";

  const [pemesanTab, setPemesanTab] = useState<"publik" | "tertentu">(
    modeParam === "tertentu" || activeOrder.requestKind === "chef" ? "tertentu" : "publik"
  );
  const [kokiTab, setKokiTab] = useState<"publik" | "direct">(
    activeOrder.requestKind === "chef" ? "direct" : "publik"
  );

  useEffect(() => {
    setPemesanTab(
      modeParam === "tertentu" || activeOrder.requestKind === "chef" ? "tertentu" : "publik"
    );
    setKokiTab(activeOrder.requestKind === "chef" ? "direct" : "publik");
  }, [activeOrder.orderCode, activeOrder.requestKind, modeParam]);

  const imgDanielAlt = "/images/chef-daniel.jpg";
  const isCancelled = activeOrder.status === "cancelled";
  const isCooking = activeOrder.status === "cooking";
  const isReady = activeOrder.status === "ready" || activeOrder.status === "delivered";
  const isCompleted = activeOrder.status === "completed";

  const statusBadgeText = isCancelled
    ? "Dibatalkan"
    : isCompleted
    ? "Selesai"
    : isReady
    ? "Siap diantar / tiba"
    : isCooking
    ? `Sedang dimasak ${displayChef}`
    : pemesanTab === "publik"
    ? "Menunggu persetujuanmu"
    : `Menunggu konfirmasi ${displayChef}`;

  const orderSwitcherList = requests.slice(0, 5);

  if (roleMode === "koki") {
    return (
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md flex-wrap">
          <div className="flex items-center gap-gutter-md min-w-0">
            <Link
              href="/"
              aria-label="Kembali"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </Link>
            <div className="min-w-0">
              <h1 className="font-headline text-headline-md sm:text-headline-lg">
                Detail Orderan {activeOrder.orderCode}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Tinjau permintaan pemesan sebelum mengambil orderan.
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
            <button
              type="button"
              onClick={() => setKokiTab("publik")}
              className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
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
              className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
                kokiTab === "direct"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Ditujukan ke Kamu
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {orderSwitcherList.map((item) => (
            <Link
              key={item.orderCode}
              href={`/pesanan/detail?code=${encodeURIComponent(item.orderCode)}`}
              onClick={() => setSelectedOrderCode(item.orderCode)}
              className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm whitespace-nowrap transition-colors ${
                item.orderCode === activeOrder.orderCode
                  ? "bg-koki-espresso text-surface-container-lowest border-koki-espresso"
                  : "bg-surface-container-lowest border-outline text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              {item.orderCode} · {item.title}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[30px] sm:text-[34px]" aria-hidden="true">
                    {activeOrder.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label text-label-sm">
                      {activeOrder.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      {kokiTab === "publik" ? "Request Terbuka" : `Request Khusus ${displayChef}`}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md mt-2">{activeOrder.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant mt-1">
                    {activeOrder.deliverTo} · {activeOrder.timeLabel} · {activeOrder.bahanMode}
                  </p>
                </div>
              </div>

              {activeOrder.bahanDetail && (
                <div className="rounded-2xl bg-sage-soft/60 p-gutter-md">
                  <p className="font-label text-label-sm text-secondary mb-1">
                    Daftar bahan dari pemesan
                  </p>
                  <p className="font-body text-body-md">{activeOrder.bahanDetail}</p>
                </div>
              )}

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
                      : activeOrder.bahanMode === "Menu chef"
                      ? "Gunakan stok bahan menu chef milikmu"
                      : "Bahan sudah disiapkan pemesan"}
                  </li>
                </ul>
              </div>
            </article>

            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md flex-wrap">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-12 h-12 rounded-full bg-sage-soft text-secondary font-headline text-title-lg flex items-center justify-center shrink-0">
                  {activeOrder.customerInitials}
                </div>
                <div className="min-w-0">
                  <p className="font-title text-title-md">{activeOrder.customerName}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeOrder.deliverTo} · 0 Flag
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/${activeOrder.customerWa}?text=Halo%20${activeOrder.customerName}%2C%20aku%20tertarik%20masakin%20${encodeURIComponent(
                  activeOrder.orderCode
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-2 rounded-full bg-secondary text-on-secondary font-label text-label-sm whitespace-nowrap"
              >
                Chat WA
              </a>
            </article>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-koki-espresso text-surface-container-lowest rounded-3xl p-4 sm:p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">Estimasi pendapatan</h2>
            <div className="bg-white/10 rounded-2xl p-gutter-md flex flex-col gap-2">
              {activeOrder.menuSubtotal > 0 && (
                <div className="flex justify-between font-body text-body-md">
                  <span>Menu chef ({activeOrder.menuCount || 1} porsi)</span>
                  <span
                    className={
                      activeOrder.wage === 0
                        ? "font-headline text-headline-sm text-primary tabular-nums"
                        : "tabular-nums"
                    }
                  >
                    {formatRp(activeOrder.menuSubtotal)}
                  </span>
                </div>
              )}
              {(activeOrder.wage > 0 || activeOrder.menuSubtotal === 0) && (
                <div className="flex justify-between font-body text-body-md">
                  <span>Upah koki bersih</span>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">
                    {formatRp(activeOrder.wage)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-body text-body-sm text-primary-container/80">
                <span>Bonus poin</span>
                <span>+15 Poin Koki</span>
              </div>
            </div>
            <Link
              href={`/pesanan/konfirmasi?code=${encodeURIComponent(activeOrder.orderCode)}`}
              onClick={() => setSelectedOrderCode(activeOrder.orderCode)}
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
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-center gap-gutter-md min-w-0">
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
            <h1 className="font-headline text-headline-md sm:text-headline-lg">
              Detail Pesanan {activeOrder.orderCode}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Pantau status request dan pilih koki pelamar.
            </p>
          </div>
        </div>
        <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
          <button
            type="button"
            onClick={() => setPemesanTab("publik")}
            className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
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
            className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
              pemesanTab === "tertentu"
                ? "bg-secondary text-on-secondary"
                : "text-on-surface-variant"
            }`}
          >
            Chef Ditentukan ({displayChef})
          </button>
        </div>
      </div>

      {/* Quick switcher between orders in AppContext */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {orderSwitcherList.map((item) => (
          <Link
            key={item.orderCode}
            href={`/pesanan/detail?code=${encodeURIComponent(item.orderCode)}`}
            onClick={() => setSelectedOrderCode(item.orderCode)}
            className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm whitespace-nowrap transition-colors ${
              item.orderCode === activeOrder.orderCode
                ? "bg-secondary text-on-secondary border-secondary"
                : "bg-surface-container-lowest border-outline text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {item.orderCode} · {item.title}
          </Link>
        ))}
      </div>

      {isCancelled && (
        <div className="rounded-3xl bg-error-container text-error p-gutter-md font-label text-label-md">
          Pesanan {activeOrder.orderCode} dibatalkan. Dana escrow dikembalikan ke saldo pemesan.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="min-w-0">
                <span
                  className={`inline-block px-3 py-1 rounded-full font-label text-label-sm ${
                    isCancelled
                      ? "bg-error-container text-error"
                      : isCooking || isReady || isCompleted
                      ? "bg-sage-soft text-secondary"
                      : "bg-primary-container text-on-primary-container"
                  }`}
                >
                  {statusBadgeText}
                </span>
                <h2 className="font-headline text-headline-sm sm:text-headline-md mt-2">
                  {activeOrder.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {activeOrder.deliverTo} · {activeOrder.timeLabel} · {activeOrder.bahanMode}
                </p>
              </div>
              <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px] sm:text-[30px]" aria-hidden="true">
                  {activeOrder.icon}
                </span>
              </span>
            </div>
            {activeOrder.bahanDetail && (
              <p className="font-body text-body-md bg-sage-soft/50 rounded-2xl p-gutter-md">
                <strong>Bahan:</strong> {activeOrder.bahanDetail}
              </p>
            )}
            <p className="font-body text-body-md bg-surface-container-low rounded-2xl p-gutter-md">
              <strong>Catatan:</strong> {activeOrder.notes}
            </p>
          </article>

          <section className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm">
            <h3 className="font-title text-title-md mb-gutter-md">Progres request</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm text-center">
              {[
                { name: "Request dibuat", active: !isCancelled },
                {
                  name:
                    activeOrder.approvedChef
                      ? `Chef ${activeOrder.approvedChef}`
                      : pemesanTab === "publik"
                      ? `${activeOrder.applicantsCount} chef melamar`
                      : `Dikirim ke ${displayChef}`,
                  active: !isCancelled,
                },
                {
                  name: "Proses masak",
                  active: isCooking || isReady || isCompleted,
                },
                {
                  name: "Tiba di kamar",
                  active: isReady || isCompleted,
                },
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

          {pemesanTab === "publik" && !activeOrder.approvedChef ? (
            <section className="bg-sage-soft border border-secondary/30 rounded-3xl p-4 sm:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <h3 className="font-title text-title-lg text-on-secondary-container">
                  {activeOrder.applicantsCount} koki sudah melamar untuk masak!
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Daniel, Raka, dan Nadia siap memasak pesananmu sekarang.
                </p>
              </div>
              <Link
                href={`/pesanan/approve-chef?code=${encodeURIComponent(activeOrder.orderCode)}`}
                onClick={() => setSelectedOrderCode(activeOrder.orderCode)}
                className="w-full sm:w-auto text-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-headline text-label-md shadow-sm whitespace-nowrap"
              >
                Pilih & Approve Chef
              </Link>
            </section>
          ) : (
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg flex items-center justify-between gap-gutter-md flex-wrap">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <SafeImg
                  src={imgDanielAlt}
                  alt={`Foto ${displayChef}`}
                  fallbackText={displayChef.slice(0, 2).toUpperCase()}
                  className="w-12 h-12 rounded-full object-cover border border-secondary shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-title text-title-md">Chef {displayChef}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeOrder.approvedChef
                      ? `Sedang diproses${activeOrder.eta ? ` · Estimasi ${activeOrder.eta}` : ""}`
                      : "4.9 ★ · Spesialis Nasi & tumisan"}
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/6281234567801"
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm whitespace-nowrap"
              >
                Chat WA
              </a>
            </section>
          )}
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-secondary-container text-on-secondary-container rounded-3xl p-4 sm:p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan biaya</h2>
          <div className="bg-white/30 rounded-2xl p-gutter-md flex flex-col gap-1.5 font-body text-body-md">
            {activeOrder.menuSubtotal > 0 && (
              <div className="flex justify-between">
                <span>Menu chef ({activeOrder.menuCount || 1} porsi)</span>
                <span className="tabular-nums">{formatRp(activeOrder.menuSubtotal)}</span>
              </div>
            )}
            {(activeOrder.wage > 0 || activeOrder.menuSubtotal === 0) && (
              <div className="flex justify-between">
                <span>Upah koki</span>
                <span className="tabular-nums">{formatRp(activeOrder.wage)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Pajak unggah request</span>
              <span className="tabular-nums">{formatRp(activeOrder.taxFee)}</span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-secondary/30 font-title text-title-md">
              <span>Total ditahan escrow</span>
              <span className="tabular-nums">{formatRp(activeOrder.total)}</span>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <Link
              href="/buat-request"
              className="w-full py-3 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-md hover:bg-surface-container-low text-center"
            >
              Buat request baru
            </Link>
            <button
              type="button"
              disabled={isCancelled || isCompleted}
              onClick={() => {
                cancelRequest(activeOrder.orderCode);
                showToast(`Pesanan ${activeOrder.orderCode} dibatalkan.`);
              }}
              className="w-full py-3 rounded-full border border-error/40 text-error bg-surface-container-lowest/70 font-label text-label-md hover:bg-error-container disabled:opacity-45 cursor-pointer"
            >
              {isCancelled ? "Pesanan sudah dibatalkan" : "Batalkan pesanan"}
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
