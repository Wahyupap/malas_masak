"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppContext";
import { SafeImg, formatRp } from "@/components/BrandElements";

function BuatRequestContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chefFromQuery = searchParams.get("chef");
  const { showToast, pemesanRoom, createRequest } = useApp();

  // Inline dummy data for chef picker & chef menu list
  const pickerChefs = [
    {
      name: "Daniel",
      initials: "DN",
      rating: 4.9,
      specialty: "Nasi & tumisan",
      avatar: "/images/chef-daniel.jpg",
      cookFee: 16000,
    },
    {
      name: "Gwen",
      initials: "GW",
      rating: 5.0,
      specialty: "Mie & sup",
      avatar: "/images/chef-gwen.jpg",
      cookFee: 17000,
    },
    {
      name: "Pedorin",
      initials: "PD",
      rating: 4.8,
      specialty: "Menu sehat",
      avatar: "/images/chef-pedorin.jpg",
      cookFee: 15000,
    },
    { name: "Salsa", initials: "SA", rating: 4.9, specialty: "Camilan manis", avatar: "", cookFee: 15000 },
    { name: "Raka", initials: "RK", rating: 4.8, specialty: "Lauk rumahan", avatar: "", cookFee: 16000 },
    { name: "Nabila", initials: "NB", rating: 4.9, specialty: "Pasta & grill", avatar: "", cookFee: 18000 },
    { name: "Alya", initials: "AL", rating: 4.9, specialty: "Dessert & roti", avatar: "", cookFee: 16000 },
    { name: "Bima", initials: "BM", rating: 4.8, specialty: "Rice bowl", avatar: "", cookFee: 17000 },
    { name: "Citra", initials: "CT", rating: 5.0, specialty: "Sayur & sup", avatar: "", cookFee: 15000 },
  ];

  const chefMenus = [
    {
      id: "m1",
      name: "Nasi Goreng Kampung",
      price: 18000,
      image: "/images/hero-nasi-goreng.jpg",
    },
    {
      id: "m2",
      name: "Rice Bowl Ayam Teriyaki",
      price: 20000,
      image: "/images/menu-rice-bowl.jpg",
    },
    {
      id: "m3",
      name: "Tumis Kangkung & Tempe",
      price: 14000,
      image: "",
    },
    {
      id: "m4",
      name: "Mie Tek-Tek Kuah Spesial",
      price: 17000,
      image: "/images/menu-mie-sup.jpg",
    },
    {
      id: "m5",
      name: "Ayam Geprek Sambal Matah",
      price: 19000,
      image: "/images/menu-rice-bowl.jpg",
    },
    {
      id: "m6",
      name: "Soto Ayam Lamongan",
      price: 17000,
      image: "/images/menu-mie-sup.jpg",
    },
  ];

  const [requestKind, setRequestKind] = useState<"publik" | "chef">("chef");
  const [selectedChef, setSelectedChef] = useState<string>(chefFromQuery || "Daniel");
  const [deliverTo, setDeliverTo] = useState(pemesanRoom || "Asrama Melati · B105");
  const [whenMode, setWhenMode] = useState<"secepatnya" | "jadwalkan">("jadwalkan");
  const [jadwalDate, setJadwalDate] = useState("2026-12-06");
  const [jadwalTime, setJadwalTime] = useState("19:30");
  const [bahanSource, setBahanSource] = useState<"menu" | "sendiri">("menu");
  const [menuQuantities, setMenuQuantities] = useState<Record<string, number>>({ m1: 1 });
  const [catatanMenu, setCatatanMenu] = useState("Tidak pedas, tambah telur mata sapi");
  const [customDish, setCustomDish] = useState(
    "Nasi goreng kampung, tidak pedas, tambah telur mata sapi"
  );
  const [sendiriMode, setSendiriMode] = useState<"foto" | "tulis">("tulis");
  const [sendiriList, setSendiriList] = useState("2 telur, nasi putih, bawang merah, kecap");
  const [refFileName, setRefFileName] = useState("Pilih foto referensi masakan");
  const [refPreview, setRefPreview] = useState<string>("");
  const [publicWageInput, setPublicWageInput] = useState<string>("15000");

  useEffect(() => {
    if (chefFromQuery) {
      setRequestKind("chef");
      setSelectedChef(chefFromQuery);
      setBahanSource("menu");
    }
  }, [chefFromQuery]);

  const handleSwitchKind = (kind: "publik" | "chef") => {
    setRequestKind(kind);
    if (kind === "publik") {
      setBahanSource("sendiri");
      if ((Number(publicWageInput) || 0) < 15000) {
        setPublicWageInput("15000");
      }
    } else {
      setBahanSource("menu");
    }
  };

  const handleSwitchBahan = (mode: "menu" | "sendiri") => {
    setBahanSource(mode);
  };

  const setQty = (id: string, next: number) => {
    setMenuQuantities((prev) => ({ ...prev, [id]: Math.max(0, next) }));
  };

  const { menuSubtotal, menuCount, firstMenuName } = useMemo(() => {
    let total = 0;
    let count = 0;
    let first = "";
    chefMenus.forEach((m) => {
      const q = menuQuantities[m.id] || 0;
      if (q > 0) {
        total += q * m.price;
        count += q;
        if (!first) first = q > 1 ? `${m.name} (${q}x)` : m.name;
      }
    });
    return { menuSubtotal: total, menuCount: count, firstMenuName: first };
  }, [menuQuantities]);

  const MIN_PUBLIC_WAGE = 15000;
  const parsedPublicWage = Math.max(0, Math.floor(Number(publicWageInput) || 0));
  const isPublicWageInvalid = requestKind === "publik" && parsedPublicWage < MIN_PUBLIC_WAGE;

  const activeChefObj = pickerChefs.find((c) => c.name === selectedChef) || pickerChefs[0];
  const privateMenuSubtotal =
    requestKind === "chef"
      ? bahanSource === "menu"
        ? menuSubtotal
        : activeChefObj.cookFee
      : 0;

  const effectiveWage = requestKind === "publik" ? parsedPublicWage : 0;
  const taxFee = 500;
  const grandTotal = effectiveWage + privateMenuSubtotal + taxFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (requestKind === "publik" && parsedPublicWage < MIN_PUBLIC_WAGE) {
      showToast("Minimal upah koki untuk request publik adalah Rp 15.000.");
      return;
    }

    if (requestKind === "chef" && bahanSource === "menu" && menuCount === 0) {
      showToast(`Pilih minimal 1 menu dari Chef ${selectedChef} terlebih dahulu.`);
      return;
    }

    const dishTitle =
      bahanSource === "menu"
        ? firstMenuName || "Nasi Goreng Kampung"
        : customDish.trim() || "Nasi telur dadar krispi";
    const timeLabel =
      whenMode === "secepatnya"
        ? "Secepatnya"
        : `${jadwalTime || "19:30"} WIB`;
    const notesText =
      bahanSource === "menu"
        ? catatanMenu.trim() || "Sesuai menu standar koki"
        : customDish.trim() || "Masak sesuai referensi";
    const icon =
      bahanSource === "menu"
        ? "skillet"
        : dishTitle.toLowerCase().includes("sup") || dishTitle.toLowerCase().includes("mie")
        ? "ramen_dining"
        : "rice_bowl";

    const created = createRequest({
      title: dishTitle,
      category: bahanSource === "menu" ? "Menu chef" : "Custom request",
      icon,
      deliverTo: deliverTo.trim() || pemesanRoom || "Asrama Melati · B105",
      requestKind,
      selectedChef: requestKind === "chef" ? selectedChef : undefined,
      timeLabel,
      isUrgent: whenMode === "secepatnya",
      bahanSource,
      bahanDetail:
        bahanSource === "sendiri"
          ? sendiriMode === "tulis"
            ? sendiriList.trim()
            : "Foto bahan terlampir"
          : undefined,
      notes: notesText,
      menuSubtotal: privateMenuSubtotal,
      menuCount: requestKind === "chef" ? (bahanSource === "menu" ? menuCount : 1) : 0,
      wage: effectiveWage,
      taxFee,
      total: grandTotal,
    });

    showToast(
      `Request ${created.orderCode} "${created.title}" terkirim (${formatRp(created.total)})!`
    );
    router.push(`/pesanan/detail?code=${encodeURIComponent(created.orderCode)}`);
  };

  return (
    <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-lg pt-5 sm:pt-gutter-xl pb-gutter-xl">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap">
        <div className="flex items-center gap-gutter-md">
          <Link
            href="/"
            aria-label="Kembali"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div>
            <h1 className="font-headline text-headline-md sm:text-headline-lg">Buat request</h1>
            <p className="font-body text-body-md text-on-surface/80">
              Ceritakan masakan yang kamu mau.
            </p>
          </div>
        </div>
      </div>

      <form className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start" onSubmit={handleSubmit}>
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline rounded-3xl shadow-sm p-4 sm:p-gutter-lg flex flex-col gap-gutter-lg">
          {bahanSource === "sendiri" && (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">Mau dimasakin apa?</span>
              <textarea
                rows={3}
                value={customDish}
                onChange={(e) => setCustomDish(e.target.value)}
                placeholder="Contoh: nasi goreng kampung, tidak pedas, tambah telur mata sapi"
                className="w-full px-gutter-md py-3 rounded-2xl bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
              />
            </label>
          )}

          {/* JENIS REQUEST */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md">Jenis request</span>
            <div className="flex flex-wrap gap-gutter-sm">
              <button
                type="button"
                aria-pressed={requestKind === "publik"}
                onClick={() => handleSwitchKind("publik")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  requestKind === "publik"
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface hover:bg-surface-container-low"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  public
                </span>
                Publik
              </button>
              <button
                type="button"
                aria-pressed={requestKind === "chef"}
                onClick={() => handleSwitchKind("chef")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  requestKind === "chef"
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface hover:bg-surface-container-low"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  person_search
                </span>
                Pilih chef
              </button>
            </div>

            {requestKind === "chef" && (
              <div className="flex bg-sage-soft/60 border border-outline rounded-3xl p-3.5 sm:p-gutter-md flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-label text-label-sm">Pilih chef aktif (geser ke samping)</span>
                  <span className="font-body text-body-sm text-on-surface-variant">9 aktif</span>
                </div>
                <div className="grid grid-flow-col grid-rows-3 auto-cols-[210px] sm:auto-cols-[240px] gap-gutter-sm overflow-x-auto pb-2">
                  {pickerChefs.map((c) => {
                    const active = selectedChef === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedChef(c.name)}
                        className={`text-left p-2.5 pr-4 rounded-full border flex items-center gap-gutter-sm cursor-pointer transition-colors ${
                          active
                            ? "border-secondary bg-sage-soft ring-1 ring-secondary"
                            : "bg-surface-container-lowest border-outline hover:bg-surface-container-low"
                        }`}
                      >
                        <SafeImg
                          src={c.avatar}
                          alt={`Foto ${c.name}`}
                          fallbackText={c.initials}
                          className="w-11 h-11 rounded-full object-cover border border-outline shrink-0"
                        />
                        <span className="min-w-0 flex flex-col">
                          <span className="font-title text-title-md truncate">{c.name}</span>
                          <span className="font-body text-body-sm text-on-surface-variant truncate">
                            {c.rating.toFixed(1)} ★ · {c.specialty}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Antar ke</span>
            <input
              type="text"
              value={deliverTo}
              onChange={(e) => setDeliverTo(e.target.value)}
              placeholder="Asrama / nomor kamar. Contoh: B105"
              className="w-full px-gutter-md py-3 rounded-full bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
            />
          </label>

          {/* KAPAN */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md">Kapan?</span>
            <div className="flex flex-wrap gap-gutter-sm">
              <button
                type="button"
                aria-pressed={whenMode === "secepatnya"}
                onClick={() => setWhenMode("secepatnya")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  whenMode === "secepatnya"
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  bolt
                </span>
                Secepatnya
              </button>
              <button
                type="button"
                aria-pressed={whenMode === "jadwalkan"}
                onClick={() => setWhenMode("jadwalkan")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  whenMode === "jadwalkan"
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  schedule
                </span>
                Jadwalkan
              </button>
            </div>
            {whenMode === "jadwalkan" && (
              <div className="flex bg-surface-container-low border border-outline rounded-3xl p-3.5 sm:p-gutter-md flex-col sm:flex-row gap-gutter-sm">
                <label className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">Pilih tanggal terima</span>
                  <input
                    type="date"
                    value={jadwalDate}
                    onChange={(e) => setJadwalDate(e.target.value)}
                    className="w-full min-w-0 appearance-none px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </label>
                <label className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">Pilih jam terima</span>
                  <input
                    type="time"
                    value={jadwalTime}
                    onChange={(e) => setJadwalTime(e.target.value)}
                    className="w-full min-w-0 appearance-none px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </label>
              </div>
            )}
          </div>

          {/* BAHAN MAKANAN */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md">Bahan makanan</span>
            <div className="flex flex-wrap gap-gutter-sm">
              {requestKind === "chef" && (
                <button
                  type="button"
                  aria-pressed={bahanSource === "menu"}
                  onClick={() => handleSwitchBahan("menu")}
                  className={`px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                    bahanSource === "menu"
                      ? "bg-secondary text-on-secondary border-secondary"
                      : "bg-surface-container-lowest border-outline text-on-surface"
                  }`}
                >
                  Gunakan menu chef
                </button>
              )}
              <button
                type="button"
                aria-pressed={bahanSource === "sendiri"}
                onClick={() => handleSwitchBahan("sendiri")}
                className={`px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                  bahanSource === "sendiri"
                    ? "bg-secondary text-on-secondary border-secondary"
                    : "bg-surface-container-lowest border-outline text-on-surface"
                }`}
              >
                Saya sediakan
              </button>
            </div>

            {bahanSource === "menu" ? (
              <div className="flex bg-sage-soft/60 border border-outline rounded-3xl p-3.5 sm:p-gutter-md flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-label text-label-sm">
                    Menu tersedia dari <strong>{selectedChef}</strong>
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    6 menu · scroll ke bawah
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm max-h-[420px] sm:max-h-[540px] overflow-y-auto pr-1.5 menu-scroll">
                  {chefMenus.map((item) => {
                    const q = menuQuantities[item.id] || 0;
                    return (
                      <article
                        key={item.id}
                        className="bg-surface-container-lowest border border-outline rounded-2xl overflow-hidden flex flex-col card-lift"
                      >
                        <SafeImg
                          src={item.image}
                          alt={item.name}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-3 flex flex-col gap-2 flex-1">
                          <div>
                            <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                            <p className="font-headline text-label-md text-secondary tabular-nums mt-0.5">
                              {formatRp(item.price)}
                            </p>
                          </div>
                          {q === 0 ? (
                            <button
                              type="button"
                              onClick={() => setQty(item.id, 1)}
                              className="mt-auto w-full py-2 px-3 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                add_shopping_cart
                              </span>
                              Add to order
                            </button>
                          ) : (
                            <div className="mt-auto flex items-center justify-between rounded-full bg-sage-soft border border-secondary/30 p-1">
                              <button
                                type="button"
                                onClick={() => setQty(item.id, q - 1)}
                                aria-label={`Kurangi ${item.name}`}
                                className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface border border-outline flex items-center justify-center hover:bg-surface-container-low cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                  remove
                                </span>
                              </button>
                              <span className="font-title text-label-md text-on-secondary-container tabular-nums px-2">
                                {q}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(item.id, q + 1)}
                                aria-label={`Tambah ${item.name}`}
                                className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center hover:brightness-110 cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                                  add
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
                <label className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md">Catatan menu</span>
                  <textarea
                    rows={2}
                    value={catatanMenu}
                    onChange={(e) => setCatatanMenu(e.target.value)}
                    placeholder="Contoh: tidak pedas, tanpa bawang goreng, tambah telur mata sapi"
                    className="w-full px-gutter-md py-2.5 rounded-2xl bg-surface-container-lowest border border-outline font-body text-body-sm focus:border-secondary focus:outline-none"
                  />
                </label>
              </div>
            ) : (
              <div className="flex bg-surface-container-low border border-outline rounded-3xl p-gutter-md flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Detail bahan (jika saya sediakan)
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  <button
                    type="button"
                    aria-pressed={sendiriMode === "foto"}
                    onClick={() => setSendiriMode("foto")}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                      sendiriMode === "foto"
                        ? "bg-secondary text-on-secondary border-secondary"
                        : "bg-surface-container-lowest border-outline text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      photo_camera
                    </span>
                    Foto bahan
                  </button>
                  <button
                    type="button"
                    aria-pressed={sendiriMode === "tulis"}
                    onClick={() => setSendiriMode("tulis")}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                      sendiriMode === "tulis"
                        ? "bg-secondary text-on-secondary border-secondary"
                        : "bg-surface-container-lowest border-outline text-on-surface"
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      edit_note
                    </span>
                    Tulis daftar bahan
                  </button>
                </div>
                {sendiriMode === "tulis" && (
                  <textarea
                    rows={2}
                    value={sendiriList}
                    onChange={(e) => setSendiriList(e.target.value)}
                    placeholder="Contoh: 2 telur, nasi putih, bawang merah, kecap"
                    className="w-full px-gutter-md py-2.5 rounded-2xl bg-surface-container-lowest border border-outline font-body text-body-sm focus:border-secondary focus:outline-none"
                  />
                )}
                <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-on-surface">
                      Foto referensi makanan
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                      Wajib
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Unggah foto contoh masakan yang ingin dimasak karena menu tidak ada di daftar chef.
                  </p>
                  <label className="mt-1 rounded-2xl border-2 border-dashed border-outline hover:border-secondary bg-surface-container-lowest p-3 flex items-center gap-gutter-sm cursor-pointer transition">
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setRefFileName(file.name);
                        setRefPreview(URL.createObjectURL(file));
                      }}
                    />
                    {refPreview ? (
                      <img
                        src={refPreview}
                        alt="Preview foto referensi makanan"
                        className="w-11 h-11 rounded-xl object-cover border border-outline shrink-0"
                      />
                    ) : (
                      <span className="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          add_photo_alternate
                        </span>
                      </span>
                    )}
                    <span className="min-w-0 flex-1 flex flex-col">
                      <span className="font-label text-label-sm text-on-surface truncate">
                        {refFileName}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        JPG atau PNG · Maks. 5 MB
                      </span>
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline font-label text-label-sm shrink-0">
                      Unggah
                    </span>
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* STICKY RINGKASAN BIAYA */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-secondary-container text-on-secondary-container rounded-3xl p-4 sm:p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan biaya</h2>

          {requestKind === "publik" ? (
            <label className="flex flex-col gap-gutter-xs">
              <span className="flex items-center justify-between gap-2">
                <span className="font-label text-label-md">Upah untuk koki</span>
                <span className="px-2 py-0.5 rounded-full bg-white/40 font-label text-label-sm">
                  Min. Rp 15.000
                </span>
              </span>
              <div className="relative flex items-center">
                <span className="absolute left-gutter-md font-label text-label-md text-on-surface-variant">
                  Rp
                </span>
                <input
                  type="number"
                  min={MIN_PUBLIC_WAGE}
                  step={1000}
                  required
                  value={publicWageInput}
                  onChange={(e) => setPublicWageInput(e.target.value)}
                  placeholder="15000"
                  inputMode="numeric"
                  className={`w-full pl-11 pr-gutter-md py-3 rounded-full bg-surface-container-lowest text-on-surface border font-body text-body-md tabular-nums focus:outline-none ${
                    isPublicWageInvalid ? "border-error ring-2 ring-error/25" : "border-outline"
                  }`}
                />
              </div>
              {isPublicWageInvalid ? (
                <span className="font-label text-label-sm text-error">
                  Minimal upah koki untuk request publik adalah Rp 15.000.
                </span>
              ) : (
                <span className="font-body text-body-sm text-on-secondary-container/80">
                  Upah minimal Rp 15.000 agar koki asrama tertarik mengambil request publikmu.
                </span>
              )}
            </label>
          ) : (
            <div className="rounded-2xl bg-white/25 p-3 font-body text-body-sm text-on-secondary-container">
              Harga otomatis dihitung dari daftar menu yang disediakan oleh{" "}
              <strong>Chef {selectedChef}</strong>.
            </div>
          )}

          <div className="bg-white/30 rounded-2xl p-gutter-md flex flex-col gap-1.5 font-body text-body-md">
            {requestKind === "chef" ? (
              <div className="flex justify-between gap-2">
                <span>
                  {bahanSource === "menu"
                    ? `Menu Chef ${selectedChef} (${menuCount} porsi)`
                    : `Tarif masak Chef ${selectedChef}`}
                </span>
                <span className="tabular-nums">{formatRp(privateMenuSubtotal)}</span>
              </div>
            ) : (
              <div className="flex justify-between gap-2">
                <span>Upah koki</span>
                <span className="tabular-nums">{formatRp(effectiveWage)}</span>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <span>Pajak unggah request</span>
              <span className="tabular-nums">{formatRp(taxFee)}</span>
            </div>
            <div className="flex justify-between gap-2 pt-1.5 border-t border-secondary/30 font-title text-title-md">
              <span>Total</span>
              <span className="tabular-nums">{formatRp(grandTotal)}</span>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)] cursor-pointer hover:brightness-105"
          >
            Kirim request
          </button>
          <p className="font-body text-body-sm text-center flex items-center justify-center gap-1">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              lock
            </span>
            Dana ditahan escrow sampai makanan tiba.
          </p>
        </aside>
      </form>
    </main>
  );
}

export default function BuatRequestPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto p-8 font-body">Memuat form request...</div>}>
      <BuatRequestContent />
    </Suspense>
  );
}
