"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "./AppContext";
import { formatRp } from "./BrandElements";

export function BerandaKoki() {
  const {
    chefReady,
    toggleChefReady,
    toggleRole,
    showToast,
    requests,
    takeRequestAsChef,
    updateOrderStatus,
    setSelectedOrderCode,
  } = useApp();
  const [filter, setFilter] = useState<"all" | "urgent" | "belanja" | "tersedia">("all");

  const kokiStats = [
    {
      icon: "payments",
      iconWrap: "bg-primary-container text-on-primary-container",
      value: "Rp 185rb",
      label: "Upah minggu ini",
    },
    {
      icon: "star",
      iconWrap: "bg-primary-container text-on-primary-container",
      value: "4.9 ★",
      label: "24 pesanan",
    },
    {
      icon: "verified",
      iconWrap: "bg-sage-soft text-secondary",
      value: "240",
      label: "Poin · 0 Flag",
    },
  ];

  const orderanTersedia = useMemo(
    () =>
      requests.filter(
        (r) =>
          r.status === "open" ||
          (r.status === "waiting_chef" && r.selectedChef === "Daniel")
      ),
    [requests]
  );

  const masakanAktif = useMemo(
    () =>
      requests.filter(
        (r) =>
          (r.status === "cooking" || r.status === "ready") &&
          (r.approvedChef === "Daniel" || r.selectedChef === "Daniel")
      ),
    [requests]
  );

  const priorityOrder = useMemo(
    () =>
      [...orderanTersedia].sort(
        (a, b) => b.wage + b.menuSubtotal - (a.wage + a.menuSubtotal)
      )[0],
    [orderanTersedia]
  );

  const filterChips = [
    { id: "all", label: `Semua (${orderanTersedia.length})` },
    { id: "urgent", label: "Secepatnya" },
    { id: "belanja", label: "Koki belanja" },
    { id: "tersedia", label: "Bahan tersedia" },
  ] as const;

  const aturanKoki = [
    {
      icon: "task_alt",
      text: "Ambil maksimal 3 orderan bersamaan agar masakan tetap hangat",
    },
    {
      icon: "receipt_long",
      text: "Unggah foto nota belanja jika memilih orderan Koki belanja",
    },
    {
      icon: "account_balance_wallet",
      text: "Upah cair otomatis ke saldo koki setelah pemesan konfirmasi",
    },
  ];

  const filteredOrders = useMemo(() => {
    if (filter === "all") return orderanTersedia;
    return orderanTersedia.filter((o) => o.tags.includes(filter));
  }, [filter, orderanTersedia]);

  const handleAmbil = (code: string, title: string) => {
    takeRequestAsChef(code, "Daniel");
    showToast(`Orderan ${code} (${title}) diambil! Lanjut cek detail & masak.`);
  };

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-10 sm:gap-[56px] pt-5 sm:pt-gutter-xl pb-gutter-xl">
      {/* HERO */}
      <section id="beranda" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                skillet
              </span>
              Mode Koki Aktif · Seni Kuliner PIB
            </span>
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                bolt
              </span>
              {orderanTersedia.length} orderan menunggu
            </span>
          </div>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
            Ada{" "}
            <span className="relative inline-block text-koki-terracotta">
              {orderanTersedia.length} orderan
              <svg
                aria-hidden="true"
                className="absolute left-0 -bottom-2 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C30 2 60 12 100 6C140 0 170 10 198 4"
                  stroke="#3D2112"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            butuh koki sekarang.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Ambil request dari teman satu asrama, belanja bahan jika diperlukan, dan dapatkan upah koki langsung setelah makanan tiba.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <a
              href="#orderan-tersedia"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)] transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                receipt_long
              </span>
              Lihat orderan tersedia
            </a>
            <Link
              href="/pesanan"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-4 rounded-full bg-surface-container-lowest border border-outline text-on-surface font-label text-label-md hover:bg-primary-container/40"
            >
              Masakan aktif ({masakanAktif.length})
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-gutter-xs max-w-lg">
            {kokiStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-container-lowest border border-outline rounded-2xl p-3 flex items-center gap-gutter-sm"
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${stat.iconWrap}`}
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {stat.icon}
                  </span>
                </span>
                <div>
                  <p className="font-headline text-title-md tabular-nums">{stat.value}</p>
                  <p className="font-label text-label-sm text-on-surface-variant">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Order Spotlight */}
        <div className="lg:col-span-5 relative">
          <div
            className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 bg-primary/25 blob-photo"
            aria-hidden="true"
          />
          <div className="relative bg-koki-espresso text-surface-container-lowest rounded-3xl p-4 sm:p-gutter-lg shadow-xl flex flex-col gap-gutter-md border border-koki-espresso">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  local_fire_department
                </span>
                Orderan prioritas
              </span>
              <span className="font-label text-label-sm text-primary-container tabular-nums">
                {priorityOrder
                  ? `${
                      priorityOrder.wage === 0 && priorityOrder.menuSubtotal > 0
                        ? "Menu chef"
                        : "Upah tertinggi"
                    } · ${priorityOrder.timeLabel}`
                  : "Semua diambil"}
              </span>
            </div>
            {priorityOrder ? (
              <>
                <div className="flex items-start gap-gutter-md pt-1">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[30px] sm:text-[34px]" aria-hidden="true">
                      {priorityOrder.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-headline text-headline-sm text-surface-container-lowest">
                      {priorityOrder.title}
                    </h2>
                    <p className="font-body text-body-sm text-primary-container/90 mt-1">
                      {priorityOrder.deliverTo} · {priorityOrder.bahanMode}
                    </p>
                  </div>
                </div>
                <div className="bg-white/10 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-sm text-primary-container/80">
                      {priorityOrder.wage === 0 && priorityOrder.menuSubtotal > 0
                        ? "Harga menu chef"
                        : "Upah koki bersih"}
                    </p>
                    <p className="font-headline text-headline-md text-surface-container-lowest tabular-nums">
                      {formatRp(priorityOrder.wage + priorityOrder.menuSubtotal)}
                    </p>
                  </div>
                  <Link
                    href={`/pesanan/konfirmasi?code=${encodeURIComponent(priorityOrder.orderCode)}`}
                    onClick={() => setSelectedOrderCode(priorityOrder.orderCode)}
                    className="w-full sm:w-auto text-center px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm whitespace-nowrap hover:brightness-105"
                  >
                    Ambil sekarang
                  </Link>
                </div>
              </>
            ) : (
              <p className="font-body text-body-md text-primary-container/90 py-4">
                Semua orderan tersedia sudah diambil. Cek tab Sedang Dimasak untuk memperbarui progres.
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15 text-primary-container/85 font-body text-body-sm">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  lock
                </span>
                Dana pemesan sudah ditahan
              </span>
              <span>Jarak ~3 menit</span>
            </div>
          </div>
        </div>
      </section>

      {/* ORDERAN TERSEDIA */}
      <section id="orderan-tersedia" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <div className="inline-flex items-center gap-gutter-xs text-koki-terracotta font-label text-label-sm mb-1">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                notifications_active
              </span>
              Siap diambil sekarang
            </div>
            <h2 className="font-headline text-headline-lg">Orderan tersedia</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Pilih request yang sesuai dengan jadwal dan bahan yang kamu punya.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter orderan">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                aria-pressed={filter === chip.id}
                onClick={() => setFilter(chip.id)}
                className={`px-3.5 py-2 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
                  filter === chip.id
                    ? "bg-koki-espresso text-surface-container-lowest"
                    : "bg-surface-container-lowest border border-outline text-on-surface-variant hover:bg-primary-container/50"
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filteredOrders.map((order) => {
            const isUrgent = order.tags.includes("urgent");
            return (
              <article
                key={order.orderCode}
                className="card-lift bg-surface-container-lowest border border-outline rounded-3xl p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm"
              >
                <div className="flex gap-gutter-md">
                  <div className="w-16 h-16 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[34px]" aria-hidden="true">
                      {order.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-gutter-xs flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label text-label-sm">
                        {order.category}
                      </span>
                      {order.requestKind === "chef" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-sm">
                          Khusus kamu
                        </span>
                      )}
                      {isUrgent ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                          {order.timeLabel}
                        </span>
                      ) : (
                        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {order.timeLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="font-title text-title-md mt-1.5">{order.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                      {order.deliverTo} · {order.bahanMode}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
                  <div>
                    <p className="font-label text-label-sm text-on-surface-variant">
                      {order.wage === 0 && order.menuSubtotal > 0 ? "Harga menu" : "Upah koki"}
                    </p>
                    <p className="font-title text-title-md tabular-nums">
                      {formatRp(order.wage + order.menuSubtotal)}
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <Link
                      href={`/pesanan/detail?code=${encodeURIComponent(order.orderCode)}`}
                      onClick={() => setSelectedOrderCode(order.orderCode)}
                      className="px-3 py-2.5 rounded-full border border-outline text-on-surface font-label text-label-sm hover:bg-surface-container-low"
                    >
                      Detail
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleAmbil(order.orderCode, order.title)}
                      className="px-gutter-md py-2.5 rounded-full font-label text-label-md cursor-pointer bg-primary text-on-primary hover:brightness-105"
                    >
                      Ambil
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* MASAKAN AKTIF KAMU */}
      <section
        id="masakan-aktif"
        className="relative bg-koki-espresso text-surface-container-lowest rounded-3xl p-4 sm:p-gutter-lg lg:p-gutter-xl shadow-lg overflow-hidden"
      >
        <svg
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-72 text-primary/15"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <circle cx="100" cy="100" r="100" />
        </svg>
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="self-start px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm">
              {masakanAktif.length} pesanan aktif
            </span>
            <h2 className="font-headline text-headline-lg text-surface-container-lowest">
              Sedang kamu masak
            </h2>
            <p className="font-body text-body-md text-primary-container/85">
              Perbarui status masak dan unggah nota belanja agar dana escrow cepat cair.
            </p>
            <Link
              href="/pesanan"
              className="self-start px-gutter-lg py-3 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-md shadow-sm hover:bg-surface-container-low"
            >
              Buka halaman Pesanan
            </Link>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {masakanAktif.map((item) => {
              const isReady = item.status === "ready";
              const waHref = `https://wa.me/${item.customerWa}?text=${encodeURIComponent(
                `Halo ${item.customerName}, pesanan ${item.orderCode} sedang aku masak ya!`
              )}`;
              return (
                <article
                  key={item.orderCode}
                  className="card-lift bg-surface-container-lowest text-on-surface rounded-3xl p-gutter-md flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="min-w-0">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          isReady
                            ? "bg-sage-soft text-on-secondary-container"
                            : "bg-primary-container text-on-primary-container"
                        }`}
                      >
                        {isReady ? "Siap diantar" : "Sedang dimasak"}
                      </span>
                      <h3 className="font-title text-title-md mt-2">{item.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.orderCode} · {item.deliverTo}
                      </p>
                    </div>
                    <span className="font-title text-title-md text-koki-terracotta tabular-nums whitespace-nowrap shrink-0">
                      {formatRp(item.wage + item.menuSubtotal)}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    {!isReady ? (
                      <button
                        type="button"
                        onClick={() => {
                          updateOrderStatus(item.orderCode, "ready");
                          showToast(`Pesanan ${item.orderCode} siap diantar!`);
                        }}
                        className="flex-1 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer hover:brightness-105"
                      >
                        Siap diantar
                      </button>
                    ) : (
                      <Link
                        href="/pesanan"
                        onClick={() => setSelectedOrderCode(item.orderCode)}
                        className="flex-1 py-2.5 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-md text-center"
                      >
                        Antar ke kamar
                      </Link>
                    )}

                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-full border border-outline font-label text-label-md hover:bg-surface-container-low whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        chat
                      </span>
                      Chat WA
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALUR KERJA & KEAMANAN KOKI */}
      <section
        id="alur-koki"
        className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center shadow-sm"
      >
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm">Aturan main Mode Koki</h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
            {aturanKoki.map((rule) => (
              <li key={rule.text} className="flex items-start sm:items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-koki-terracotta shrink-0" aria-hidden="true">
                  {rule.icon}
                </span>
                <span>{rule.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div id="profil" className="rounded-3xl bg-primary-container p-4 sm:p-gutter-lg flex flex-col gap-gutter-sm">
          <p className="font-title text-title-lg text-on-primary-container">Mau istirahat dulu?</p>
          <p className="font-body text-body-sm text-on-primary-container/80 text-balance">
            Kamu bisa mematikan status Siap Masak atau kembali ke Mode Pemesan kapan saja.
          </p>
          <div className="flex flex-col sm:flex-row gap-gutter-sm pt-1">
            <button
              type="button"
              onClick={toggleChefReady}
              className="flex-1 px-gutter-md py-3 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-md sm:whitespace-nowrap text-center cursor-pointer"
            >
              {chefReady ? "Nonaktifkan status koki" : "Aktifkan status koki"}
            </button>
            <button
              type="button"
              onClick={toggleRole}
              className="px-gutter-md py-3 rounded-full bg-surface-container-lowest border border-outline font-label text-label-md sm:whitespace-nowrap text-center cursor-pointer"
            >
              Ke Mode Pemesan
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
