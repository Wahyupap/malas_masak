"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SafeImg } from "@/components/BrandElements";

export default function DaftarKokiPage() {
  const [sortBy, setSortBy] = useState<"rating" | "points" | "orders" | "newest">("rating");
  const [page, setPage] = useState(1);
  const perPage = 20;

  // Inline dummy data for 24 active chefs in Dorm PIB
  const dummyChefs = [
    {
      id: 1,
      name: "Gwen",
      initials: "GW",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrC0713OfeiO2n4JdJb0yiiCQq2YzpQSu4-uB456MgEVEGus_bpTnfyp0dUHLVLoGAZI7N93aB7O2OmQZJOvpkAU2785AWnGKa5fQVoU639bbLstufabWFDiU3yeGdnyvx0OJrd7WUzvJyC8LREa8P5q9V0MAwQbEOyDLrQl4hov_ZFvXUOnfaz3hLr9koW-M3MxrDdTUTf83PZNM4v3VgJoTDozC4T80DJxPtTvyLxe-e_Ia4Vr",
      dorm: "Asrama Melati",
      specialty: "Mie & sup hangat",
      rating: 5.0,
      points: 420,
      orders: 41,
      joinedDaysAgo: 45,
      badgeBg: "bg-sage-soft text-secondary",
      wa: "6281234567802",
    },
    {
      id: 2,
      name: "Daniel",
      initials: "DN",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrDIW-4Zchrfyn2UVXR_Kn4-aYu8S6i_1gCTPaWKiNk0y0G0RdG0E6sONl9gvRIGweMmYQ-0YWxc9TApJajbJqk7cfwWxpFwd3iigRNwxu3kFPPxJDZMJycuFD1Eg6kMY_Mb9ciKgrobl7OaIHhpYFZuZXGohREFSlyAmal1kLpgSRWiOTwY3fQ58cFPrVBoAp7r262Gb2HipL_MbuTqzf1GB_JczWd1Cee2nO28UiCHdmEjaoaRCw",
      dorm: "Asrama Anggrek",
      specialty: "Nasi & tumisan",
      rating: 4.9,
      points: 390,
      orders: 38,
      joinedDaysAgo: 60,
      badgeBg: "bg-primary-container text-primary",
      wa: "6281234567801",
    },
    {
      id: 3,
      name: "Citra",
      initials: "CT",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrDRDtssl4UHxMLZI3f_KBsLEc6bYfyAaf4sRpxEtFaoR4cDjKIF265t6rpEPgOWgvx-PVUcoMg9tvSNmbBzivYIq-T3P5_j6e1Ya7QWtW91insgZRhYvLzGX0B7vLQS3Qta6BDQON4x2HybrgO4TDtOZ-wcijjjPuKP7sJUZUWPLNJDNeDBE0s-bbUp970E9EqLm-C-5Eg7sYCZBN8m5jcrafGzZxqa7vN_pQx20JGHOWmpcEY",
      dorm: "Asrama Melati",
      specialty: "Menu sehat & salad",
      rating: 5.0,
      points: 310,
      orders: 26,
      joinedDaysAgo: 18,
      badgeBg: "bg-primary-container text-primary",
      wa: "6281234567804",
    },
    { id: 4, name: "Raka", initials: "RK", avatar: "", dorm: "Asrama Cempaka", specialty: "Nasi goreng & lauk", rating: 4.9, points: 445, orders: 44, joinedDaysAgo: 72, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567805" },
    {
      id: 5,
      name: "Pedorin",
      initials: "PD",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrDRDtssl4UHxMLZI3f_KBsLEc6bYfyAaf4sRpxEtFaoR4cDjKIF265t6rpEPgOWgvx-PVUcoMg9tvSNmbBzivYIq-T3P5_j6e1Ya7QWtW91insgZRhYvLzGX0B7vLQS3Qta6BDQON4x2HybrgO4TDtOZ-wcijjjPuKP7sJUZUWPLNJDNeDBE0s-bbUp970E9EqLm-C-5Eg7sYCZBN8m5jcrafGzZxqa7vN_pQx20JGHOWmpcEY",
      dorm: "Asrama Anggrek",
      specialty: "Menu sehat",
      rating: 4.8,
      points: 280,
      orders: 24,
      joinedDaysAgo: 35,
      badgeBg: "bg-primary-container text-primary",
      wa: "6281234567803",
    },
    { id: 6, name: "Alya", initials: "AL", avatar: "", dorm: "Asrama Melati", specialty: "Minuman & kopi susu", rating: 4.9, points: 350, orders: 33, joinedDaysAgo: 28, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567806" },
    { id: 7, name: "Nabila", initials: "NB", avatar: "", dorm: "Asrama Kenanga", specialty: "Camilan & dessert", rating: 4.8, points: 265, orders: 22, joinedDaysAgo: 14, badgeBg: "bg-primary-container text-primary", wa: "6281234567807" },
    { id: 8, name: "Bima", initials: "BM", avatar: "", dorm: "Asrama Cempaka", specialty: "Ayam geprek & sambal", rating: 4.7, points: 330, orders: 36, joinedDaysAgo: 52, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567808" },
    { id: 9, name: "Tara", initials: "TR", avatar: "", dorm: "Asrama Melati", specialty: "Sup & soto bening", rating: 4.9, points: 215, orders: 17, joinedDaysAgo: 6, badgeBg: "bg-primary-container text-primary", wa: "6281234567809" },
    { id: 10, name: "Farhan", initials: "FH", avatar: "", dorm: "Asrama Anggrek", specialty: "Nasi & lauk rumahan", rating: 4.8, points: 375, orders: 39, joinedDaysAgo: 68, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567811" },
    { id: 11, name: "Maya", initials: "MY", avatar: "", dorm: "Asrama Kenanga", specialty: "Camilan gurih", rating: 4.9, points: 195, orders: 14, joinedDaysAgo: 4, badgeBg: "bg-primary-container text-primary", wa: "6281234567812" },
    { id: 12, name: "Kevin", initials: "KV", avatar: "", dorm: "Asrama Cempaka", specialty: "Mie tek-tek & kwetiau", rating: 4.7, points: 295, orders: 29, joinedDaysAgo: 40, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567813" },
    { id: 13, name: "Sinta", initials: "SN", avatar: "", dorm: "Asrama Melati", specialty: "Menu sehat rendah kalori", rating: 5.0, points: 180, orders: 12, joinedDaysAgo: 3, badgeBg: "bg-primary-container text-primary", wa: "6281234567814" },
    { id: 14, name: "Yoga", initials: "YG", avatar: "", dorm: "Asrama Anggrek", specialty: "Nasi bakar & lalapan", rating: 4.8, points: 340, orders: 32, joinedDaysAgo: 49, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567815" },
    { id: 15, name: "Dina", initials: "DN", avatar: "", dorm: "Asrama Kenanga", specialty: "Minuman segar & teh", rating: 4.7, points: 210, orders: 18, joinedDaysAgo: 11, badgeBg: "bg-primary-container text-primary", wa: "6281234567816" },
    { id: 16, name: "Hendra", initials: "HD", avatar: "", dorm: "Asrama Cempaka", specialty: "Tumis kangkung & capcay", rating: 4.8, points: 405, orders: 42, joinedDaysAgo: 80, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567817" },
    { id: 17, name: "Laras", initials: "LR", avatar: "", dorm: "Asrama Melati", specialty: "Pasta & mie panggang", rating: 4.9, points: 165, orders: 11, joinedDaysAgo: 2, badgeBg: "bg-primary-container text-primary", wa: "6281234567818" },
    { id: 18, name: "Bagus", initials: "BG", avatar: "", dorm: "Asrama Anggrek", specialty: "Nasi & telur balado", rating: 4.6, points: 250, orders: 27, joinedDaysAgo: 38, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567819" },
    { id: 19, name: "Putri", initials: "PT", avatar: "", dorm: "Asrama Kenanga", specialty: "Roti bakar & camilan", rating: 4.8, points: 145, orders: 9, joinedDaysAgo: 1, badgeBg: "bg-primary-container text-primary", wa: "6281234567820" },
    { id: 20, name: "Arif", initials: "AR", avatar: "", dorm: "Asrama Cempaka", specialty: "Soto ayam & kuah hangat", rating: 4.7, points: 315, orders: 30, joinedDaysAgo: 55, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567821" },
    { id: 21, name: "Vina", initials: "VN", avatar: "", dorm: "Asrama Melati", specialty: "Smoothie & menu sehat", rating: 4.9, points: 230, orders: 20, joinedDaysAgo: 16, badgeBg: "bg-primary-container text-primary", wa: "6281234567822" },
    { id: 22, name: "Reza", initials: "RZ", avatar: "", dorm: "Asrama Anggrek", specialty: "Nasi teriyaki & bento", rating: 4.8, points: 290, orders: 25, joinedDaysAgo: 24, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567823" },
    { id: 23, name: "Intan", initials: "IN", avatar: "", dorm: "Asrama Kenanga", specialty: "Kue cubit & camilan", rating: 4.6, points: 175, orders: 13, joinedDaysAgo: 8, badgeBg: "bg-primary-container text-primary", wa: "6281234567824" },
    { id: 24, name: "Ilham", initials: "IL", avatar: "", dorm: "Asrama Cempaka", specialty: "Mie goreng & lauk", rating: 4.7, points: 270, orders: 23, joinedDaysAgo: 31, badgeBg: "bg-sage-soft text-secondary", wa: "6281234567825" },
  ];

  const sortedChefs = useMemo(() => {
    const copy = [...dummyChefs];
    if (sortBy === "rating") copy.sort((a, b) => b.rating - a.rating || b.points - a.points);
    if (sortBy === "points") copy.sort((a, b) => b.points - a.points);
    if (sortBy === "orders") copy.sort((a, b) => b.orders - a.orders);
    if (sortBy === "newest") copy.sort((a, b) => a.joinedDaysAgo - b.joinedDaysAgo);
    return copy;
  }, [sortBy]);

  const totalPages = Math.ceil(sortedChefs.length / perPage);
  const currentSlice = sortedChefs.slice((page - 1) * perPage, page * perPage);
  const startNum = (page - 1) * perPage + 1;
  const endNum = Math.min(page * perPage, sortedChefs.length);

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-gutter-xl pb-gutter-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex items-start gap-gutter-md">
          <Link
            href="/"
            aria-label="Kembali ke beranda"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0 mt-0.5"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage-soft text-secondary font-label text-label-sm mb-2">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                verified
              </span>
              {dummyChefs.length} koki siap masak di Dorm PIB
            </span>
            <h1 className="font-headline text-headline-lg text-on-surface">Daftar Koki Aktif</h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Pilih koki Seni Kuliner favoritmu untuk langsung buat request atau tanya lewat WhatsApp.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Urutkan daftar koki">
          <span className="font-label text-label-sm text-on-surface-variant mr-1">Urutkan:</span>
          {(
            [
              { id: "rating", label: "Rating tertinggi" },
              { id: "points", label: "Poin tertinggi" },
              { id: "orders", label: "Pesanan selesai" },
              { id: "newest", label: "Chef terbaru" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={sortBy === s.id}
              onClick={() => {
                setSortBy(s.id);
                setPage(1);
              }}
              className={`px-3.5 py-2 rounded-full border font-label text-label-sm cursor-pointer transition-colors ${
                sortBy === s.id
                  ? "bg-secondary text-on-secondary border-secondary"
                  : "bg-surface-container-lowest border-outline text-on-surface hover:bg-surface-container-low"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-body-sm text-on-surface-variant px-1">
        <span>
          Menampilkan{" "}
          <strong className="text-on-surface">
            {startNum}–{endNum}
          </strong>{" "}
          dari <strong className="text-on-surface">{sortedChefs.length} koki aktif</strong>
        </span>
        <span className="tabular-nums">
          Halaman {page} dari {totalPages}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {currentSlice.map((chef) => (
          <article
            key={chef.id}
            className="card-lift bg-surface-container-lowest border border-outline rounded-[28px] p-gutter-md flex flex-col justify-between gap-gutter-sm shadow-sm"
          >
            <div className="flex flex-col items-center text-center gap-1.5">
              <div className="relative">
                <SafeImg
                  src={chef.avatar}
                  alt={`Foto ${chef.name}`}
                  fallbackText={chef.initials}
                  fallbackClassName={chef.badgeBg}
                  className="w-20 h-20 rounded-full object-cover border-2 border-secondary/30 shadow-sm text-xl"
                />
                <span
                  className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-secondary ring-2 ring-surface-container-lowest"
                  title="Siap masak"
                />
              </div>
              <h2 className="font-title text-title-md text-on-surface mt-1">{chef.name}</h2>
              <p className="font-body text-body-sm text-on-surface-variant">{chef.dorm}</p>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label text-label-sm text-on-surface">
                {chef.specialty}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-center bg-surface-container-low/70 rounded-2xl p-2 mt-1">
              <div>
                <p className="font-headline text-label-md text-secondary tabular-nums">{chef.rating.toFixed(1)} ★</p>
                <p className="font-body text-[11px] text-on-surface-variant">Rating</p>
              </div>
              <div className="border-x border-outline-variant">
                <p className="font-headline text-label-md text-on-surface tabular-nums">{chef.points}</p>
                <p className="font-body text-[11px] text-on-surface-variant">Poin</p>
              </div>
              <div>
                <p className="font-headline text-label-md text-on-surface tabular-nums">{chef.orders}</p>
                <p className="font-body text-[11px] text-on-surface-variant">Selesai</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 pt-1">
              <a
                href={`https://wa.me/${chef.wa}?text=Halo%20${encodeURIComponent(
                  chef.name
                )}%2C%20aku%20mau%20tanya%20soal%20masakan%20di%20malas%20masak!`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat WhatsApp ${chef.name}`}
                className="w-10 h-10 rounded-full border border-outline flex items-center justify-center text-secondary hover:bg-sage-soft shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
              </a>
              <Link
                href={`/buat-request?chef=${encodeURIComponent(chef.name)}`}
                className="flex-1 py-2.5 px-3 rounded-full bg-primary text-on-primary font-label text-label-sm text-center hover:brightness-95 transition"
              >
                Pilih Koki
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-center gap-gutter-sm pt-gutter-sm">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm disabled:opacity-40 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_left
          </span>
          Sebelumnya
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
          <button
            key={pNum}
            type="button"
            onClick={() => setPage(pNum)}
            aria-current={pNum === page ? "page" : undefined}
            className={`w-9 h-9 rounded-full font-label text-label-sm cursor-pointer ${
              pNum === page
                ? "bg-secondary text-on-secondary"
                : "bg-surface-container-lowest border border-outline text-on-surface hover:bg-surface-container-low"
            }`}
          >
            {pNum}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm disabled:opacity-40 cursor-pointer"
        >
          Berikutnya
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            chevron_right
          </span>
        </button>
      </div>
    </main>
  );
}
