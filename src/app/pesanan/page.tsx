"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/AppContext";
import { SafeImg, formatRp } from "@/components/BrandElements";

export default function PesananPage() {
  const {
    roleMode,
    showToast,
    requests,
    selectedOrderCode,
    setSelectedOrderCode,
    updateOrderStatus,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<"QRIS" | "E-wallet">("QRIS");
  const [sourceTab, setSourceTab] = useState<"menu" | "bahan">("menu");

  const imgGwen = "/images/chef-gwen.jpg";
  const imgDaniel = "/images/chef-daniel.jpg";

  const kokiOrders = useMemo(
    () =>
      requests.filter(
        (r) =>
          (r.status === "cooking" || r.status === "ready" || r.status === "delivered") &&
          (r.approvedChef === "Daniel" || r.selectedChef === "Daniel")
      ),
    [requests]
  );

  const pemesanOrders = useMemo(
    () =>
      requests.filter(
        (r) => r.customerName === "Salsa" && r.status !== "cancelled"
      ),
    [requests]
  );

  const activeKokiOrder =
    kokiOrders.find((r) => r.orderCode === selectedOrderCode) ||
    kokiOrders[0] ||
    requests.find((r) => r.orderCode === "#MM-204") ||
    requests[0];

  const activePemesanOrder =
    pemesanOrders.find((r) => r.orderCode === selectedOrderCode) ||
    pemesanOrders.find((r) => r.orderCode === "#MM-204") ||
    pemesanOrders[0] ||
    requests[0];

  if (roleMode === "koki") {
    const kokiStage =
      activeKokiOrder.status === "delivered" || activeKokiOrder.status === "completed"
        ? 4
        : activeKokiOrder.status === "ready"
        ? 3
        : 2;

    const kokiSteps = [
      { label: "Orderan diterima", time: activeKokiOrder.createdAt || "18:50 WIB" },
      {
        label: sourceTab === "menu" ? "Menyiapkan menu" : "Cek bahan pemesan",
        time: "18:58 WIB",
      },
      { label: "Sedang dimasak", time: activeKokiOrder.eta ? `Estimasi ${activeKokiOrder.eta}` : "19:05 WIB" },
      {
        label: "Diantar ke kamar",
        time: kokiStage >= 4 ? "Selesai diantar" : "Menunggu pengantaran",
      },
    ];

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
                Orderan Aktif {activeKokiOrder.orderCode}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                {activeKokiOrder.title} · Antar ke {activeKokiOrder.deliverTo}
              </p>
            </div>
          </div>
          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1 rounded-full bg-surface-container-low border border-outline">
            <button
              type="button"
              onClick={() => setSourceTab("menu")}
              className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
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
              className={`px-3 sm:px-4 py-2 rounded-full font-label text-xs sm:text-label-sm cursor-pointer truncate ${
                sourceTab === "bahan"
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : "text-on-surface-variant"
              }`}
            >
              Bahan dari pemesan
            </button>
          </div>
        </div>

        {kokiOrders.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {kokiOrders.map((o) => (
              <button
                key={o.orderCode}
                type="button"
                onClick={() => setSelectedOrderCode(o.orderCode)}
                className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm whitespace-nowrap cursor-pointer ${
                  o.orderCode === activeKokiOrder.orderCode
                    ? "bg-koki-espresso text-surface-container-lowest border-koki-espresso"
                    : "bg-surface-container-lowest border-outline text-on-surface-variant"
                }`}
              >
                {o.orderCode} · {o.title}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-sm">Progres memasak</h2>
                <Link
                  href={`/pesanan/detail?code=${encodeURIComponent(activeKokiOrder.orderCode)}`}
                  className="font-label text-label-sm text-koki-terracotta underline whitespace-nowrap"
                >
                  Lihat detail
                </Link>
              </div>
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
                      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 border-b border-outline-variant pb-3">
                        <span className="font-title text-title-md">{s.label}</span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {s.time}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-col sm:flex-row gap-gutter-sm pt-2">
                <button
                  type="button"
                  disabled={kokiStage >= 3}
                  onClick={() => {
                    updateOrderStatus(activeKokiOrder.orderCode, "ready");
                    showToast(`Status ${activeKokiOrder.orderCode} diperbarui: Siap diantar.`);
                  }}
                  className="w-full sm:flex-1 py-3 px-4 rounded-full bg-primary text-on-primary font-label text-label-md disabled:opacity-50 cursor-pointer"
                >
                  {kokiStage >= 3 ? "Sudah siap diantar ✓" : "Siap diantar"}
                </button>
                <button
                  type="button"
                  disabled={kokiStage >= 4}
                  onClick={() => {
                    updateOrderStatus(activeKokiOrder.orderCode, "delivered");
                    showToast(`Pesanan ${activeKokiOrder.orderCode} ditandai sudah diantar ke kamar!`);
                  }}
                  className="w-full sm:flex-1 py-3 px-4 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-md disabled:opacity-50 cursor-pointer"
                >
                  {kokiStage >= 4 ? "Sudah diantar ✓" : "Tandai sudah diantar"}
                </button>
              </div>
            </section>

            {/* PEMESAN CARD */}
            <section className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-14 h-14 rounded-full bg-sage-soft text-secondary font-headline text-headline-sm flex items-center justify-center shrink-0">
                  {activeKokiOrder.customerInitials}
                </div>
                <div className="min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-sage-soft text-secondary font-label text-label-sm">
                    Pemesan
                  </span>
                  <h2 className="font-title text-title-lg mt-1">{activeKokiOrder.customerName}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {activeKokiOrder.deliverTo}
                  </p>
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
                  href={`https://wa.me/${activeKokiOrder.customerWa}?text=${encodeURIComponent(
                    `Halo ${activeKokiOrder.customerName}, pesanan ${activeKokiOrder.orderCode} lagi aku masak ya!`
                  )}`}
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

            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm">
              <h3 className="font-title text-title-md mb-2">Catatan pesanan</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {sourceTab === "menu"
                  ? activeKokiOrder.notes
                  : activeKokiOrder.bahanDetail ||
                    "Pemesan sudah menitipkan bahan di lobi asrama lantai 1."}
              </p>
            </article>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-koki-espresso text-surface-container-lowest rounded-3xl p-4 sm:p-gutter-lg shadow-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">Yang kamu terima</h2>
            <div className="bg-white/10 rounded-2xl p-gutter-md flex flex-col gap-2 font-body text-body-md">
              {activeKokiOrder.menuSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Harga menu ({activeKokiOrder.menuCount || 1} porsi)</span>
                  <span className="tabular-nums">{formatRp(activeKokiOrder.menuSubtotal)}</span>
                </div>
              )}
              {(activeKokiOrder.wage > 0 || activeKokiOrder.menuSubtotal === 0) && (
                <div className="flex justify-between">
                  <span>Upah masak</span>
                  <span className="tabular-nums">{formatRp(activeKokiOrder.wage)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Bonus poin koki</span>
                <span className="tabular-nums text-primary-container">+15 Poin</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/15 font-title text-title-md">
                <span>Total bersih ke saldo</span>
                <span className="tabular-nums text-primary">
                  {formatRp(activeKokiOrder.menuSubtotal + activeKokiOrder.wage)}
                </span>
              </div>
            </div>
            <p className="font-body text-body-sm text-primary-container/80 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                lock
              </span>
              Dana escrow otomatis masuk ke saldo koki begitu {activeKokiOrder.customerName} menekan konfirmasi terima.
            </p>
          </aside>
        </div>
      </main>
    );
  }

  // PEMESAN ORDER VIEW
  const received = activePemesanOrder.status === "completed";
  const hasChef = Boolean(activePemesanOrder.approvedChef || activePemesanOrder.selectedChef);
  const isCookingOrDone =
    activePemesanOrder.status === "cooking" ||
    activePemesanOrder.status === "ready" ||
    activePemesanOrder.status === "delivered" ||
    activePemesanOrder.status === "completed";

  const chefDisplayName =
    activePemesanOrder.approvedChef || activePemesanOrder.selectedChef || "Menunggu koki";
  const chefAvatar =
    chefDisplayName === "Gwen"
      ? imgGwen
      : chefDisplayName === "Daniel"
      ? imgDaniel
      : "";

  const pemesanSteps = [
    { label: "Dipesan", time: activePemesanOrder.createdAt || "18:45 WIB", done: true },
    {
      label: hasChef ? `Koki terima (${chefDisplayName})` : "Menunggu koki melamar",
      time: hasChef ? "Terkonfirmasi" : `${activePemesanOrder.applicantsCount} pelamar`,
      done: hasChef,
    },
    {
      label: "Sedang dimasak",
      time: isCookingOrDone ? activePemesanOrder.eta || "Sedang diproses" : "Menunggu",
      done: isCookingOrDone,
    },
    {
      label: "Diantar ke kamar",
      time: received
        ? "Selesai diterima"
        : activePemesanOrder.status === "ready" || activePemesanOrder.status === "delivered"
        ? "Siap / diantar"
        : activePemesanOrder.timeLabel,
      done: received || activePemesanOrder.status === "delivered",
    },
  ];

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
              Pesanan aktif {activePemesanOrder.orderCode}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              {activePemesanOrder.title} · {activePemesanOrder.deliverTo}
            </p>
          </div>
        </div>
        <Link
          href={`/pesanan/detail?code=${encodeURIComponent(activePemesanOrder.orderCode)}`}
          className="w-full sm:w-auto text-center px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm hover:bg-surface-container-low"
        >
          Lihat detail {activePemesanOrder.orderCode}
        </Link>
      </div>

      {pemesanOrders.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {pemesanOrders.map((o) => (
            <button
              key={o.orderCode}
              type="button"
              onClick={() => setSelectedOrderCode(o.orderCode)}
              className={`px-3.5 py-1.5 rounded-full border font-label text-label-sm whitespace-nowrap cursor-pointer ${
                o.orderCode === activePemesanOrder.orderCode
                  ? "bg-secondary text-on-secondary border-secondary"
                  : "bg-surface-container-lowest border-outline text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              {o.orderCode} · {o.title}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <section className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm">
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
                  <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 border-b border-outline-variant pb-3">
                    <span className="font-title text-title-md">{step.label}</span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {step.time}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-secondary-container text-on-secondary-container rounded-3xl p-4 sm:p-gutter-lg shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <SafeImg
                src={chefAvatar}
                alt={`Foto ${chefDisplayName}`}
                fallbackText={chefDisplayName.slice(0, 2).toUpperCase()}
                className="w-16 h-16 rounded-full object-cover border-2 border-surface-container-lowest shrink-0"
              />
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-sm">
                  {hasChef ? "Koki aktif" : "Belum ada koki"}
                </span>
                <h2 className="font-title text-title-lg mt-1">{chefDisplayName}</h2>
                <p className="font-body text-body-sm">
                  {hasChef
                    ? "5.0 ★ · Asrama Melati · 31 pesanan selesai"
                    : `${activePemesanOrder.applicantsCount} koki melamar · siap dipilih`}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-gutter-xs">
              {!hasChef ? (
                <Link
                  href={`/pesanan/approve-chef?code=${encodeURIComponent(activePemesanOrder.orderCode)}`}
                  className="px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm"
                >
                  Pilih & Approve Chef
                </Link>
              ) : (
                <>
                  <Link
                    href="/report?target=chef"
                    className="px-gutter-md py-2.5 rounded-full bg-surface-container-lowest text-error border border-outline font-label text-label-sm hover:bg-error-container"
                  >
                    Lapor Chef
                  </Link>
                  <a
                    href={`https://wa.me/6281234567802?text=${encodeURIComponent(
                      `Halo ${chefDisplayName}, bagaimana status pesanan ${activePemesanOrder.orderCode}?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm hover:brightness-110"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    Chat WhatsApp
                  </a>
                </>
              )}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan & nota belanja</h2>
          <div className="rounded-2xl bg-surface-container-low p-gutter-md flex flex-col gap-2 font-body text-body-md">
            {(activePemesanOrder.wage > 0 || activePemesanOrder.menuSubtotal === 0) && (
              <div className="flex justify-between gap-2">
                <span>Upah koki</span>
                <span className="tabular-nums">{formatRp(activePemesanOrder.wage)}</span>
              </div>
            )}
            {activePemesanOrder.menuSubtotal > 0 && (
              <div className="flex justify-between gap-2">
                <span>Menu / nota bahan</span>
                <span className="tabular-nums">{formatRp(activePemesanOrder.menuSubtotal)}</span>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <span>Biaya layanan & pajak</span>
              <span className="tabular-nums">{formatRp(activePemesanOrder.taxFee)}</span>
            </div>
            <div className="flex justify-between gap-2 pt-2 border-t border-outline font-title text-title-md">
              <span>Total dibayar</span>
              <span className="tabular-nums">{formatRp(activePemesanOrder.total)}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-outline p-3 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm">
                {activePemesanOrder.bahanMode} · Dorm PIB
              </span>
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
              updateOrderStatus(activePemesanOrder.orderCode, "completed");
              showToast(
                `Pesanan ${activePemesanOrder.orderCode} selesai! Dana escrow sudah diteruskan ke ${chefDisplayName}.`
              );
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
