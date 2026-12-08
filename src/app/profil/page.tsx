"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { SafeImg, formatRp } from "@/components/BrandElements";
import { RoleToggleSwitch } from "@/components/RoleToggleSwitch";

export default function ProfilPage() {
  const router = useRouter();
  const {
    roleMode,
    setRoleMode,
    toggleRole,
    setIsSignedIn,
    pemesanRoom,
    setPemesanRoom,
    chefRoom,
    setChefRoom,
    showToast,
    requests,
    setSelectedOrderCode,
  } = useApp();

  const kokiActiveOrders = requests.filter(
    (r) =>
      (r.status === "cooking" || r.status === "ready" || r.status === "delivered") &&
      (r.approvedChef === "Daniel" || r.selectedChef === "Daniel")
  );

  const pemesanActiveOrders = requests.filter(
    (r) => r.customerName === "Salsa" && r.status !== "cancelled" && r.status !== "completed"
  );
  const pemesanActiveOrder =
    pemesanActiveOrders.find((r) => r.status === "cooking" || r.status === "ready") ||
    pemesanActiveOrders[0] ||
    requests[0];

  const [editingRoom, setEditingRoom] = useState(false);
  const [draftPemesanRoom, setDraftPemesanRoom] = useState(pemesanRoom);
  const [draftChefRoom, setDraftChefRoom] = useState(chefRoom);

  // Inline dummy data for Pemesan history & Koki reviews
  const pemesanHistory = [
    {
      id: "h1",
      title: "Ayam teriyaki + telur dadar",
      meta: "Kemarin · koki Daniel",
      total: 33000,
      status: "Selesai",
    },
    {
      id: "h2",
      title: "Mie tek-tek kuah",
      meta: "3 hari lalu · koki Gwen",
      total: 24000,
      status: "Selesai",
    },
    {
      id: "h3",
      title: "Tumis kangkung & tempe",
      meta: "Minggu lalu · koki Pedorin",
      total: 19500,
      status: "Selesai",
    },
  ];

  const chefReviews = [
    {
      id: "rev-1",
      reviewer: "Salsa · Kamar B105",
      rating: 5.0,
      comment:
        "Nasi gorengnya enak banget, porsinya pas dan diantar masih hangat. Nota belanja juga jelas.",
      menuMeta: "Menu: Nasi goreng kampung · Kemarin",
    },
    {
      id: "rev-2",
      reviewer: "Bima · Kamar A201",
      rating: 4.8,
      comment: "Cepat dimasakinnya, pas banget buat makan malam habis nugas.",
      menuMeta: "Menu: Mie tek-tek kuah · 3 hari lalu",
    },
  ];

  const imgDanielAlt = "/images/chef-daniel.jpg";

  const handleSignOut = () => {
    setIsSignedIn(false);
    setRoleMode("pemesan");
    showToast("Kamu sudah keluar dari akun.");
    router.push("/");
  };

  if (roleMode === "koki") {
    return (
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <aside className="lg:col-span-4 bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <SafeImg
                src={imgDanielAlt}
                alt="Foto Daniel"
                fallbackText="DN"
                className="w-16 h-16 rounded-full object-cover border-2 border-primary shrink-0"
              />
              <div className="min-w-0">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[11px] mb-1">
                  Koki Terverifikasi
                </span>
                <h1 className="font-headline text-headline-md">Daniel</h1>
                <p className="font-body text-body-sm text-on-surface-variant">
                  NIM 2024103045 · Seni Kuliner
                </p>
                <p className="font-label text-label-sm text-koki-terracotta mt-0.5">{chefRoom}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-primary-container/50 p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-label text-label-sm">Mode aktif</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Ganti ke Mode Pemesan
                </p>
              </div>
              <RoleToggleSwitch roleMode={roleMode} onToggle={toggleRole} />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-primary-container/60 p-2 sm:p-3">
                <p className="font-headline text-title-md sm:text-title-lg tabular-nums">240</p>
                <p className="font-label text-[11px] text-on-surface-variant">Poin</p>
              </div>
              <div className="rounded-2xl bg-primary-container/60 p-2 sm:p-3">
                <p className="font-headline text-title-md sm:text-title-lg tabular-nums whitespace-nowrap">
                  4.9 ★
                </p>
                <p className="font-label text-[11px] text-on-surface-variant">Rating</p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-2 sm:p-3">
                <p className="font-headline text-title-md sm:text-title-lg tabular-nums">0</p>
                <Link
                  href="/appeal-flag"
                  className="font-label text-[11px] text-secondary underline whitespace-nowrap"
                >
                  Flag · Appeal
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-koki-espresso text-surface-container-lowest p-gutter-md flex items-center justify-between">
              <div>
                <p className="font-label text-label-sm text-primary-container/80">
                  Upah minggu ini
                </p>
                <p className="font-headline text-headline-md tabular-nums">Rp 185.000</p>
              </div>
              <span
                className="material-symbols-outlined text-primary text-[28px]"
                aria-hidden="true"
              >
                account_balance_wallet
              </span>
            </div>

            {editingRoom ? (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={draftChefRoom}
                  onChange={(e) => setDraftChefRoom(e.target.value)}
                  className="w-full px-3 py-2 rounded-full border border-outline bg-surface-container-lowest text-body-sm"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setChefRoom(draftChefRoom.trim() || chefRoom);
                      setEditingRoom(false);
                      showToast("Lokasi dapur/kamar koki diperbarui.");
                    }}
                    className="flex-1 py-2 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-sm cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingRoom(false)}
                    className="px-3 py-2 rounded-full border border-outline font-label text-label-sm cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    setDraftChefRoom(chefRoom);
                    setEditingRoom(true);
                  }}
                  className="w-full py-2.5 px-4 rounded-full border border-outline font-label text-label-sm hover:bg-surface-container-low text-left flex items-center justify-between cursor-pointer"
                >
                  <span>Ubah nomor kamar asrama</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    edit
                  </span>
                </button>
                <Link
                  href="/appeal-flag"
                  className="w-full py-2.5 px-4 rounded-full border border-outline font-label text-label-sm hover:bg-surface-container-low text-left flex items-center justify-between"
                >
                  <span>Appeal flag</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    gavel
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="w-full py-2.5 px-4 rounded-full border border-error/30 text-error font-label text-label-sm hover:bg-error-container text-left flex items-center justify-between cursor-pointer"
                >
                  <span>Keluar dari akun</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    logout
                  </span>
                </button>
              </div>
            )}
          </aside>

          <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="bg-koki-espresso text-surface-container-lowest rounded-3xl p-4 sm:p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                <h2 className="font-headline text-headline-sm">
                  Pesanan yang sedang dikerjakan
                </h2>
                <Link
                  href="/pesanan"
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm"
                >
                  Kelola orderan aktif
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {kokiActiveOrders.length === 0 ? (
                  <div className="sm:col-span-2 rounded-2xl bg-white/10 p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
                    <p className="font-body text-body-sm text-primary-container/80">
                      Belum ada orderan aktif yang sedang dimasak. Ambil request di beranda koki.
                    </p>
                    <Link
                      href="/"
                      className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm"
                    >
                      Lihat request masuk
                    </Link>
                  </div>
                ) : (
                  kokiActiveOrders.slice(0, 4).map((ord) => (
                    <Link
                      key={ord.orderCode}
                      href={`/pesanan/detail?code=${encodeURIComponent(ord.orderCode)}`}
                      onClick={() => setSelectedOrderCode(ord.orderCode)}
                      className="rounded-2xl bg-white/10 hover:bg-white/15 p-gutter-md transition-colors block"
                    >
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-[11px] ${
                          ord.status === "ready" || ord.status === "delivered"
                            ? "bg-sage-soft text-secondary"
                            : "bg-primary text-on-primary"
                        }`}
                      >
                        {ord.status === "ready"
                          ? "Siap diantar"
                          : ord.status === "delivered"
                          ? "Diantar"
                          : "Sedang dimasak"}
                      </span>
                      <p className="font-title text-title-md mt-2">
                        {ord.orderCode} · {ord.title}
                      </p>
                      <p className="font-body text-body-sm text-primary-container/80">
                        {ord.customerName} · {ord.deliverTo} · {formatRp(ord.menuSubtotal + ord.wage)}
                      </p>
                    </Link>
                  ))
                )}
              </div>
            </div>

            <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm">Ulasan publik</h2>
              <div className="flex flex-col gap-gutter-sm">
                {chefReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-surface-container-low/70 border border-outline-variant p-gutter-md flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-title text-title-md">{rev.reviewer}</span>
                      <span className="font-label text-label-sm text-secondary tabular-nums">
                        {rev.rating.toFixed(1)} ★
                      </span>
                    </div>
                    <p className="font-body text-body-md">{rev.comment}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{rev.menuMeta}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="bg-sage-soft border border-secondary/30 rounded-3xl p-4 sm:p-gutter-lg flex items-center justify-between gap-gutter-md flex-wrap">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-secondary text-[28px]"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <div>
                  <h3 className="font-title text-title-md text-on-secondary-container">
                    Catatan kejujuran (0 flag)
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Tidak ada pelanggaran nota belanja maupun keterlambatan antaran.
                  </p>
                </div>
              </div>
              <Link
                href="/appeal-flag"
                className="px-4 py-2 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm"
              >
                Ajukan banding
              </Link>
            </article>
          </section>
        </div>
      </main>
    );
  }

  // PROFIL PEMESAN
  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <aside className="lg:col-span-4 bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-sage-soft text-secondary font-headline text-headline-md flex items-center justify-center shrink-0">
              SA
            </div>
            <div className="min-w-0">
              <h1 className="font-headline text-headline-md">Salsa</h1>
              <p className="font-body text-body-sm text-on-surface-variant">
                NIM 2024103118 · Terverifikasi
              </p>
              <p className="font-label text-label-sm text-secondary mt-0.5">{pemesanRoom}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-surface-container-low p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-label text-label-sm">Mode aktif</p>
              <p className="font-body text-body-sm text-on-surface-variant">Ganti peran akun</p>
            </div>
            <RoleToggleSwitch roleMode={roleMode} onToggle={toggleRole} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-sage-soft/70 p-2 sm:p-3">
              <p className="font-headline text-title-md sm:text-title-lg tabular-nums">12</p>
              <p className="font-label text-[11px] text-on-surface-variant">Pesanan</p>
            </div>
            <div className="rounded-2xl bg-primary-container/70 p-2 sm:p-3">
              <p className="font-headline text-title-md sm:text-title-lg tabular-nums">80</p>
              <p className="font-label text-[11px] text-on-surface-variant">Poin</p>
            </div>
            <div className="rounded-2xl bg-surface-container-low p-2 sm:p-3">
              <p className="font-headline text-title-md sm:text-title-lg tabular-nums">0</p>
              <Link
                href="/appeal-flag"
                className="font-label text-[11px] text-secondary underline whitespace-nowrap"
              >
                Flag · Appeal
              </Link>
            </div>
          </div>

          {editingRoom ? (
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={draftPemesanRoom}
                onChange={(e) => setDraftPemesanRoom(e.target.value)}
                className="w-full px-3 py-2 rounded-full border border-outline bg-surface-container-lowest text-body-sm"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPemesanRoom(draftPemesanRoom.trim() || pemesanRoom);
                    setEditingRoom(false);
                    showToast("Nomor kamar berhasil diperbarui.");
                  }}
                  className="flex-1 py-2 rounded-full bg-secondary text-on-secondary font-label text-label-sm cursor-pointer"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setEditingRoom(false)}
                  className="px-3 py-2 rounded-full border border-outline font-label text-label-sm cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-xs">
              <button
                type="button"
                onClick={() => {
                  setDraftPemesanRoom(pemesanRoom);
                  setEditingRoom(true);
                }}
                className="w-full py-2.5 px-4 rounded-full border border-outline font-label text-label-sm hover:bg-surface-container-low text-left flex items-center justify-between cursor-pointer"
              >
                <span>Ubah nomor kamar asrama</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  edit
                </span>
              </button>
              <Link
                href="/appeal-flag"
                className="w-full py-2.5 px-4 rounded-full border border-outline font-label text-label-sm hover:bg-surface-container-low text-left flex items-center justify-between"
              >
                <span>Appeal flag</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  gavel
                </span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 px-4 rounded-full border border-error/30 text-error font-label text-label-sm hover:bg-error-container text-left flex items-center justify-between cursor-pointer"
              >
                <span>Keluar dari akun</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  logout
                </span>
              </button>
            </div>
          )}
        </aside>

        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="bg-secondary-container text-on-secondary-container rounded-3xl p-4 sm:p-gutter-lg shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="min-w-0">
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-sm">
                Pesanan aktif · {pemesanActiveOrder.orderCode}
              </span>
              <h2 className="font-headline text-headline-sm mt-2">
                {pemesanActiveOrder.title}
                {pemesanActiveOrder.approvedChef
                  ? ` · Koki ${pemesanActiveOrder.approvedChef}`
                  : pemesanActiveOrder.selectedChef
                  ? ` · Menunggu Koki ${pemesanActiveOrder.selectedChef}`
                  : " · Request Publik"}
              </h2>
              <p className="font-body text-body-sm">
                {pemesanActiveOrder.status === "cooking"
                  ? `Sedang dimasak · Estimasi ${pemesanActiveOrder.eta || pemesanActiveOrder.timeLabel}`
                  : pemesanActiveOrder.status === "ready"
                  ? "Siap diantar ke kamarmu"
                  : pemesanActiveOrder.status === "delivered"
                  ? "Sedang diantar ke kamar"
                  : pemesanActiveOrder.status === "waiting_chef"
                  ? "Menunggu konfirmasi koki"
                  : `${pemesanActiveOrder.applicantsCount} koki tertarik · ${formatRp(pemesanActiveOrder.total)}`}
              </p>
            </div>
            <Link
              href={`/pesanan/detail?code=${encodeURIComponent(pemesanActiveOrder.orderCode)}`}
              onClick={() => setSelectedOrderCode(pemesanActiveOrder.orderCode)}
              className="w-full sm:w-auto text-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-headline text-label-md shadow-sm whitespace-nowrap"
            >
              Lacak
            </Link>
          </div>

          <article className="bg-surface-container-lowest border border-outline rounded-3xl p-4 sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm">Riwayat pesanan</h2>
            <div className="flex flex-col gap-gutter-sm">
              {pemesanHistory.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-surface-container-low/70 border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap"
                >
                  <div className="min-w-0">
                    <p className="font-title text-title-md">{item.title}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">{item.meta}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-title text-title-md tabular-nums">{formatRp(item.total)}</p>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-soft text-secondary font-label text-[11px]">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
