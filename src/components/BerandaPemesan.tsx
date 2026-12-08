"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "./AppContext";
import { SafeImg, formatRp } from "./BrandElements";

export function BerandaPemesan() {
  const { isSignedIn, requests, setSelectedOrderCode } = useApp();

  const openRequests = requests.filter((r) => r.status === "open");
  const activeCooking =
    requests.find((r) => r.status === "cooking" || r.status === "ready") || requests[0];

  const heroImage = "/images/hero-nasi-goreng.jpg";

  const heroDanielAvatar = "/images/chef-daniel.jpg";

  const trustBadges = [
    { icon: "verified", line1: "Koki terverifikasi", line2: "NIM kampus" },
    { icon: "door_front", line1: "Diantar sampai", line2: "depan kamar" },
    { icon: "shield_lock", line1: "Dana aman", line2: "sampai puas" },
  ];

  const steps = [
    {
      icon: "edit_note",
      iconWrap: "bg-sage-soft text-secondary",
      cardOffset: "",
      title: "Tulis request",
      desc: "Ceritakan masakan yang kamu mau dan tentukan upah koki.",
    },
    {
      icon: "skillet",
      iconWrap: "bg-primary-container text-primary",
      cardOffset: "md:translate-y-5",
      title: "Koki memasak",
      desc: "Koki Seni Kuliner menerima, belanja, dan memasak pesananmu.",
    },
    {
      icon: "room_service",
      iconWrap: "bg-sage-soft text-secondary",
      cardOffset: "",
      title: "Diantar ke kamar",
      desc: "Makanan sampai di asrama, dana cair setelah kamu puas.",
    },
  ];

  const activeChefs = [
    {
      name: "Daniel",
      initials: "DN",
      specialty: "Nasi & tumisan",
      rating: "4.9 ★ · 24 pesanan",
      offsetClass: "",
      avatar: "/images/chef-daniel.jpg",
      waHref:
        "https://wa.me/6281234567801?text=Halo%20Daniel%2C%20aku%20mau%20minta%20masakin%20lewat%20malas%20masak!",
    },
    {
      name: "Gwen",
      initials: "GW",
      specialty: "Mie & sup hangat",
      rating: "5.0 ★ · 31 pesanan",
      offsetClass: "sm:-translate-y-3",
      avatar: "/images/chef-gwen.jpg",
      waHref:
        "https://wa.me/6281234567802?text=Halo%20Gwen%2C%20aku%20mau%20minta%20masakin%20lewat%20malas%20masak!",
    },
    {
      name: "Pedorin",
      initials: "PD",
      specialty: "Menu sehat",
      rating: "4.8 ★ · 19 pesanan",
      offsetClass: "",
      avatar: "/images/chef-pedorin.jpg",
      waHref:
        "https://wa.me/6281234567803?text=Halo%20Pedorin%2C%20aku%20mau%20minta%20masakin%20lewat%20malas%20masak!",
    },
  ];



  const kokiCtaStats = [
    { value: "15rb+", label: "Avg Upah / order" },
    { value: "24", label: "Koki aktif" },
    { value: "Bebas", label: "Atur jadwal" },
  ];

  const trustPoints = [
    { icon: "lock", text: "Pembayaran escrow ditahan sampai makanan tiba" },
    { icon: "receipt_long", text: "Nota belanja bahan transparan di halaman Pesanan" },
    { icon: "flag", text: "Jumlah flag koki tampil terbuka" },
  ];

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-10 sm:gap-14 lg:gap-[72px] pt-5 sm:pt-gutter-xl pb-gutter-xl">
      {/* HERO */}
      <section id="beranda" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="self-start inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-sage-soft text-on-secondary-container font-label text-label-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              restaurant
            </span>
            Dimasak mahasiswa Seni Kuliner PIB
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface text-balance">
            Lapar tapi malas masak? Temanmu yang{" "}
            <span className="relative inline-block text-secondary">
              masakin
              <svg
                aria-hidden="true"
                className="absolute left-0 -bottom-2 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 8C30 2 60 12 100 6C140 0 170 10 198 4"
                  stroke="#DA7B45"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Tulis menu yang kamu mau, pilih koki, dan makanan hangat diantar langsung ke pintu kamar asramamu.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
            <Link
              href="/buat-request"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-4 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)] transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                skillet
              </span>
              Minta masakin
            </Link>
            <Link
              href="/koki"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 sm:py-4 rounded-full bg-surface-container-lowest border border-outline text-on-surface font-label text-label-md hover:bg-surface-container-low"
            >
              Lihat koki aktif
            </Link>
          </div>
          <div className="flex flex-wrap gap-4 sm:gap-gutter-lg pt-gutter-xs">
            {trustBadges.map((item) => (
              <div key={item.icon} className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-sage-soft text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <span className="font-label text-label-sm text-on-surface-variant leading-4">
                  {item.line1}
                  <br />
                  {item.line2}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative pb-4 sm:pb-0">
          <div
            className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 bg-secondary-container blob-photo"
            aria-hidden="true"
          />
          <div className="relative bg-secondary-container p-1.5 sm:p-gutter-sm rounded-[28px] sm:rounded-[36px] shadow-xl rotate-[1deg] sm:rotate-[1.5deg]">
            <SafeImg
              src={heroImage}
              alt="Nasi goreng hangat buatan koki mahasiswa Seni Kuliner"
              className="w-full aspect-square object-cover rounded-[22px] sm:rounded-[30px]"
            />
          </div>

          <Link
            href="/pesanan"
            className="absolute left-2 sm:-left-8 bottom-7 sm:bottom-10 bg-surface-container-lowest border border-outline rounded-2xl shadow-lg p-2.5 sm:p-3 flex items-center gap-2 sm:gap-gutter-sm max-w-[205px] sm:max-w-[250px] hover:bg-surface-container-low"
          >
            <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px] sm:text-[24px]" aria-hidden="true">
                local_fire_department
              </span>
            </span>
            <div className="min-w-0">
              <p className="font-title text-label-sm sm:text-label-md">Sedang dimasak</p>
              <p className="font-body text-[11px] sm:text-body-sm text-on-surface-variant truncate">
                {activeCooking
                  ? `Pesanan ${activeCooking.orderCode} · ${activeCooking.timeLabel}`
                  : "Belum ada pesanan aktif"}
              </p>
            </div>
          </Link>

          <Link
            href="/koki"
            className="absolute right-2 sm:-right-5 top-3 sm:top-8 bg-surface-container-lowest border border-outline rounded-2xl shadow-lg p-2 sm:p-3 flex items-center gap-2 sm:gap-gutter-sm hover:bg-surface-container-low"
          >
            <SafeImg
              src={heroDanielAvatar}
              alt="Foto Daniel"
              fallbackText="DN"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-secondary shrink-0"
            />
            <div>
              <p className="font-title text-label-sm sm:text-label-md">Daniel</p>
              <p className="font-label text-[11px] sm:text-label-sm text-secondary whitespace-nowrap">
                4.9 ★ · 24 pesanan
              </p>
            </div>
          </Link>

          <div className="absolute right-3 sm:right-6 bottom-0 sm:-bottom-4 bg-sage-soft text-on-secondary-container border border-outline rounded-2xl px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-md flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              verified
            </span>
            <span className="font-label text-[11px] sm:text-label-sm whitespace-nowrap">
              100% Masakan Kampus
            </span>
          </div>
        </div>
      </section>

      {/* WAVE-FRAMED HOW IT WORKS */}
      <section aria-label="Cara kerjanya" className="relative">
        <div className="text-center mb-gutter-lg">
          <h2 className="font-headline text-headline-lg">Tiga langkah, perut kenyang</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Dari tulis request sampai makanan di pintu kamar.
          </p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <svg
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] w-[68%] h-6"
            viewBox="0 0 400 24"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M2 12C50 -4 100 28 150 12C200 -4 250 28 300 12C340 0 370 20 398 12"
              stroke="#95A697"
              strokeWidth="2.5"
              strokeDasharray="3 8"
              strokeLinecap="round"
            />
          </svg>
          {steps.map((step) => (
            <article
              key={step.title}
              className={`card-lift relative bg-surface-container-lowest border border-outline rounded-[28px] p-gutter-lg text-center flex flex-col items-center gap-gutter-sm shadow-sm ${step.cardOffset}`}
            >
              <span
                className={`w-16 h-16 rounded-full flex items-center justify-center ring-8 ring-surface-container-lowest ${step.iconWrap}`}
              >
                <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                  {step.icon}
                </span>
              </span>
              <h3 className="font-title text-title-lg">{step.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* KOKI AKTIF */}
      <section
        id="koki"
        className="relative bg-secondary-container text-on-secondary-container rounded-3xl sm:rounded-[40px] p-5 sm:p-gutter-lg lg:p-gutter-xl shadow-lg overflow-hidden"
      >
        <svg
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-72 text-white/10"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <circle cx="100" cy="100" r="100" />
        </svg>
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-on-secondary-container">
              Koki aktif sekarang
            </h2>
            <p className="font-body text-body-md">
              Pilih langsung koki favoritmu, atau biarkan request-mu terbuka untuk semua.
            </p>
            <span className="self-start px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-sm">
              24 koki siap masak
            </span>
            <Link
              href="/koki"
              className="self-start px-gutter-lg py-3 rounded-full bg-surface-container-lowest text-on-surface font-label text-label-md shadow-sm hover:bg-surface-container-low"
            >
              Lihat semua koki
            </Link>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {activeChefs.map((chef) => (
              <article
                key={chef.name}
                className={`card-lift bg-surface-container-lowest/70 rounded-[28px] p-gutter-md flex flex-col items-center text-center gap-1 ${chef.offsetClass}`}
              >
                <div className="p-1.5 rounded-full bg-surface-container-lowest ring-2 ring-white/60 shadow-md">
                  <SafeImg
                    src={chef.avatar}
                    alt={`Foto ${chef.name}`}
                    fallbackText={chef.initials}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                </div>
                <h3 className="font-title text-title-md text-on-surface mt-2">{chef.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{chef.specialty}</p>
                <p className="font-label text-label-sm text-secondary tabular-nums">{chef.rating}</p>
                <a
                  href={chef.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat WhatsApp ${chef.name}`}
                  className="mt-2 inline-flex items-center justify-center gap-1.5 px-gutter-md py-2 rounded-full bg-secondary text-on-secondary font-label text-label-md hover:brightness-110 transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  Chat WhatsApp
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST TERBUKA */}
      <section id="pesanan" className="flex flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <div className="flex-1 border-t border-outline" />
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              favorite
            </span>
            <div className="text-center">
              <h2 className="font-headline text-headline-md">Request terbuka</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Belum diambil koki · {openRequests.length} tersedia
              </p>
            </div>
            <span className="material-symbols-outlined text-primary" aria-hidden="true">
              favorite
            </span>
          </div>
          <div className="flex-1 border-t border-outline" />
        </div>

        {openRequests.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline rounded-[28px] p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <p className="font-title text-title-md">Semua request terbuka sudah diambil koki!</p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Buat request baru agar koki asrama bisa langsung memasakkan untukmu.
            </p>
            <Link
              href="/buat-request"
              className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md"
            >
              Buat request baru
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {openRequests.map((req) => (
              <article
                key={req.orderCode}
                className="card-lift bg-surface-container-lowest border border-outline rounded-[28px] p-gutter-md flex flex-col justify-between gap-gutter-md shadow-sm"
              >
                <div className="flex gap-gutter-md">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 ${req.iconWrap}`}
                  >
                    <span className="material-symbols-outlined text-[38px]" aria-hidden="true">
                      {req.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-gutter-xs flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low font-label text-label-sm">
                        {req.category}
                      </span>
                      <span className={`font-label text-label-sm ${req.timeClass}`}>
                        {req.timeLabel}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md mt-1">{req.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {req.deliverTo} · {req.bahanMode}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
                  <div>
                    <p className="font-label text-label-sm text-on-surface-variant">Upah koki</p>
                    <p className="font-title text-title-md tabular-nums">{formatRp(req.wage)}</p>
                  </div>
                  <Link
                    href={`/pesanan/detail?code=${encodeURIComponent(req.orderCode)}`}
                    onClick={() => setSelectedOrderCode(req.orderCode)}
                    className="px-gutter-lg py-2.5 rounded-full bg-surface-container-lowest border border-outline text-on-surface font-label text-label-md hover:bg-surface-container-low transition-colors duration-state-change"
                  >
                    Detail
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* KOKI CTA BAND */}
      <section
        id="profil"
        className="relative overflow-hidden rounded-3xl sm:rounded-[40px] bg-secondary text-on-secondary p-5 sm:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center shadow-lg"
      >
        <svg
          aria-hidden="true"
          className="absolute -left-10 -bottom-20 w-80 text-white/5"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <path d="M100 10C150 0 195 50 190 105C185 160 140 200 90 190C40 180 5 135 15 85C22 45 60 15 100 10Z" />
        </svg>
        <div className="relative lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md sm:text-headline-lg text-on-secondary">
            Jago masak? Jadikan upah tambahan.
          </h2>
          <p className="font-body text-body-md sm:text-body-lg text-on-secondary/85 max-w-prose">
            Mahasiswa Seni Kuliner bisa mengambil request dari teman satu asrama, dapat poin, rating, dan upah tiap pesanan selesai.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-gutter-sm">
            <Link
              href="/daftar-chef"
              className="w-full sm:w-auto text-center px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-md hover:brightness-105"
            >
              Daftar jadi koki
            </Link>
            <a
              href="#beranda"
              className="w-full sm:w-auto text-center px-gutter-xl py-3.5 rounded-full border border-white/40 text-on-secondary font-label text-label-md hover:bg-white/10"
            >
              Lihat cara kerjanya
            </a>
          </div>
        </div>
        <div className="relative lg:col-span-5 grid grid-cols-3 gap-2 sm:gap-gutter-sm text-center">
          {kokiCtaStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white/10 p-2.5 sm:p-gutter-md">
              <p className="font-headline text-title-md sm:text-headline-md tabular-nums">
                {stat.value}
              </p>
              <p className="font-label text-[11px] sm:text-label-sm text-on-secondary/80 leading-tight mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST / AUTH PANEL */}
      <section className="bg-surface-container-lowest border border-outline rounded-3xl sm:rounded-[32px] p-5 sm:p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center shadow-sm">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm">Makan enak, uang aman</h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
            {trustPoints.map((point) => (
              <li key={point.text} className="flex items-start sm:items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">
                  {point.icon}
                </span>
                <span>{point.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-sage-soft p-4 sm:p-gutter-lg flex flex-col gap-gutter-sm">
          <p className="font-title text-title-lg">
            {isSignedIn ? "Sudah masuk sebagai Salsa" : "Siap makan malam ini?"}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            {isSignedIn
              ? "Lihat pesanan aktifmu atau buat request baru kapan saja."
              : "Masuk dengan nomor HP mahasiswa untuk mulai."}
          </p>
          <div className="flex flex-col sm:flex-row gap-gutter-sm">
            {isSignedIn ? (
              <>
                <Link
                  href="/buat-request"
                  className="flex-1 text-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-md"
                >
                  Minta masakin
                </Link>
                <Link
                  href="/profil"
                  className="flex-1 text-center px-gutter-lg py-3 rounded-full bg-surface-container-lowest border border-outline font-label text-label-md"
                >
                  Profil Salsa
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/masuk"
                  className="flex-1 text-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-md"
                >
                  Masuk
                </Link>
                <Link
                  href="/masuk"
                  className="flex-1 text-center px-gutter-lg py-3 rounded-full bg-surface-container-lowest border border-outline font-label text-label-md"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
