"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { SafeImg } from "@/components/BrandElements";

function ApproveChefContent() {
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code");
  const { showToast, getOrderByCode, approveChefForRequest, setSelectedOrderCode } = useApp();

  const order = getOrderByCode(codeParam);
  const [rejectedChefs, setRejectedChefs] = useState<string[]>([]);
  const approvedChef = order.approvedChef || null;

  // Inline dummy data for 3 applicants
  const applicants = [
    {
      name: "Daniel",
      initials: "DN",
      avatar: "/images/chef-daniel.jpg",
      dorm: "Asrama Melati",
      specialty: "Spesialis Nasi & tumisan",
      rating: 4.9,
      completed: 24,
      eta: "~15 menit",
      badge: "Tercepat",
      pitch:
        `Bahan sudah ready di dapur lantai 2, bisa langsung dimasak sekarang dan diantar ke ${order.room}.`,
      wa: "6281234567801",
      avatarBg: "bg-sage-soft text-secondary",
    },
    {
      name: "Raka",
      initials: "RK",
      avatar: "",
      dorm: "Asrama Anggrek",
      specialty: "Spesialis Masakan Rumahan",
      rating: 4.8,
      completed: 19,
      eta: "~20 menit",
      badge: "",
      pitch:
        "Bisa dimasak ekstra gurih sesuai catatanmu, bahan segar dan siap antar cepat.",
      wa: "6281234567802",
      avatarBg: "bg-primary-container text-on-primary-container",
    },
    {
      name: "Nadia",
      initials: "ND",
      avatar: "",
      dorm: "Asrama Kenanga",
      specialty: "Spesialis Sambal & Lauk",
      rating: 4.9,
      completed: 31,
      eta: "~25 menit",
      badge: "",
      pitch: `Siap antar langsung ke ${order.deliverTo} setelah matang, gratis kerupuk.`,
      wa: "6281234567803",
      avatarBg: "bg-sage-soft text-secondary",
    },
  ];

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-start sm:items-center gap-gutter-md">
          <Link
            href={`/pesanan/detail?code=${encodeURIComponent(order.orderCode)}`}
            aria-label="Kembali"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-gutter-xs flex-wrap">
              <h1 className="font-headline text-headline-md sm:text-headline-lg">Pilih & Approve Chef</h1>
              <span className="px-3 py-1 rounded-full bg-sage-soft text-secondary font-label text-label-sm">
                {order.orderCode} · {order.requestKind === "publik" ? "Publik" : "Chef"}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              3 koki Seni Kuliner melamar untuk memasak request-mu. Pilih 1 chef terbaik.
            </p>
          </div>
        </div>
      </div>

      {approvedChef && (
        <div className="rounded-3xl bg-sage-soft border border-secondary p-4 sm:p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-secondary text-[28px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <div>
              <p className="font-title text-title-md text-on-secondary-container">
                Chef {approvedChef} terpilih untuk memasak pesanan {order.orderCode}!
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Notifikasi sudah dikirim ke {approvedChef}. Pantau status masak di halaman Pesanan.
              </p>
            </div>
          </div>
          <Link
            href="/pesanan"
            onClick={() => setSelectedOrderCode(order.orderCode)}
            className="w-full sm:w-auto text-center px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm"
          >
            Lihat Pesanan Aktif
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <section className="lg:col-span-7 flex flex-col gap-gutter-md">
          {applicants.map((chef) => {
            const isApproved = approvedChef === chef.name;
            const isRejected = rejectedChefs.includes(chef.name);
            const otherApproved = Boolean(approvedChef && !isApproved);

            return (
              <article
                key={chef.name}
                className={`card-lift bg-surface-container-lowest border rounded-3xl p-gutter-md sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md transition ${
                  isApproved
                    ? "border-secondary ring-2 ring-secondary/40"
                    : "border-outline"
                } ${isRejected || otherApproved ? "opacity-55" : ""}`}
              >
                <div className="flex items-start justify-between gap-gutter-md flex-wrap">
                  <div className="flex items-center gap-gutter-md">
                    <SafeImg
                      src={chef.avatar}
                      alt={`Foto ${chef.name}`}
                      fallbackText={chef.initials}
                      fallbackClassName={chef.avatarBg}
                      className="w-16 h-16 rounded-full object-cover border-2 border-secondary shrink-0 text-xl"
                    />
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-headline text-headline-sm">{chef.name}</h2>
                        {chef.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                            {chef.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {chef.dorm} · {chef.specialty}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 font-label text-label-sm text-secondary tabular-nums">
                        <span>{chef.rating.toFixed(1)} ★</span>
                        <span>· {chef.completed} selesai</span>
                        <span>· Estimasi {chef.eta}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${chef.wa}?text=Halo%20${chef.name}%2C%20aku%20mau%20tanya%20soal%20lamaran%20pesanan%20${encodeURIComponent(
                      order.orderCode
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-outline font-label text-label-sm text-secondary hover:bg-sage-soft whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      chat
                    </span>
                    Tanya Chef
                  </a>
                </div>
                <p className="font-body text-body-md bg-surface-container-low rounded-2xl p-3">
                  &ldquo;{chef.pitch}&rdquo;
                </p>
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-gutter-sm pt-2 border-t border-outline-variant">
                  <button
                    type="button"
                    disabled={Boolean(approvedChef) || isRejected}
                    onClick={() => setRejectedChefs((prev) => [...prev, chef.name])}
                    className="px-gutter-md py-2.5 rounded-full border border-outline font-label text-label-sm hover:bg-error-container hover:text-error disabled:opacity-40 cursor-pointer"
                  >
                    {isRejected ? "Ditolak" : "Tolak"}
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(approvedChef) || isRejected}
                    onClick={() => {
                      approveChefForRequest(order.orderCode, chef.name);
                      setSelectedOrderCode(order.orderCode);
                      showToast(`Chef ${chef.name} disetujui untuk memasak ${order.orderCode}!`);
                    }}
                    className="flex-1 sm:flex-initial text-center px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {isApproved ? "Chef Dipilih ✓" : "Approve Chef Ini"}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-secondary-container text-on-secondary-container rounded-3xl p-4 sm:p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Status pemilihan chef</h2>
          <div className="bg-white/30 rounded-2xl p-gutter-md flex flex-col gap-2">
            <p className="font-label text-label-sm">Order {order.orderCode}</p>
            <p className="font-title text-title-md">{order.title}</p>
            <p className="font-body text-body-sm">
              {approvedChef
                ? `Chef terpilih: ${approvedChef} (Sedang dipersiapkan)`
                : `Menunggu persetujuanmu · ${3 - rejectedChefs.length} pelamar aktif`}
            </p>
          </div>
          <Link
            href="/pesanan"
            onClick={() => setSelectedOrderCode(order.orderCode)}
            className="w-full py-3.5 rounded-full bg-secondary text-on-secondary font-headline text-label-md text-center"
          >
            Pantau Pesanan Sekarang
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default function ApproveChefPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-8 font-body">Memuat daftar chef pelamar...</div>}>
      <ApproveChefContent />
    </Suspense>
  );
}
