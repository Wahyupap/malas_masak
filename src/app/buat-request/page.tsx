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
  const { showToast, pemesanRoom } = useApp();

  // Inline dummy data for chef picker & chef menu list
  const pickerChefs = [
    {
      name: "Daniel",
      initials: "DN",
      rating: 4.9,
      specialty: "Nasi & tumisan",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrBoIB3wlvHCzwlUOWuNf2f6tIYhfpYr2FyQlFx_Rpoa_tEHZa9DJEJ8x307FDy9mNhDWoBIGwXt9fYnTydzQDyfC0wnXCg5roe9QOSbM5gfExaa_2aHeubJyWdrF17Rv250d-Vp-XmqvQRilm-G1j9XXghbVMlv9SNHUIFNKwlF2pPrLQTU6jCMX1Y3S2QThqrEfLKZukndEggC0zxYqT3ckOT35eSce9vRdu9qOsBkye88Cg",
    },
    {
      name: "Gwen",
      initials: "GW",
      rating: 5.0,
      specialty: "Mie & sup",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrC0713OfeiO2n4JdJb0yiiCQq2YzpQSu4-uB456MgEVEGus_bpTnfyp0dUHLVLoGAZI7N93aB7O2OmQZJOvpkAU2785AWnGKa5fQVoU639bbLstufabWFDiU3yeGdnyvx0OJrd7WUzvJyC8LREa8P5q9V0MAwQbEOyDLrQl4hov_ZFvXUOnfaz3hLr9koW-M3MxrDdTUTf83PZNM4v3VgJoTDozC4T80DJxPtTvyLxe-e_Ia4Vr",
    },
    {
      name: "Pedorin",
      initials: "PD",
      rating: 4.8,
      specialty: "Menu sehat",
      avatar:
        "https://lh3.googleusercontent.com/aida/ALJJyrDRDtssl4UHxMLZI3f_KBsLEc6bYfyAaf4sRpxEtFaoR4cDjKIF265t6rpEPgOWgvx-PVUcoMg9tvSNmbBzivYIq-T3P5_j6e1Ya7QWtW91insgZRhYvLzGX0B7vLQS3Qta6BDQON4x2HybrgO4TDtOZ-wcijjjPuKP7sJUZUWPLNJDNeDBE0s-bbUp970E9EqLm-C-5Eg7sYCZBN8m5jcrafGzZxqa7vN_pQx20JGHOWmpcEY",
    },
    { name: "Salsa", initials: "SA", rating: 4.9, specialty: "Camilan manis", avatar: "" },
    { name: "Raka", initials: "RK", rating: 4.8, specialty: "Lauk rumahan", avatar: "" },
    { name: "Nabila", initials: "NB", rating: 4.9, specialty: "Pasta & grill", avatar: "" },
    { name: "Alya", initials: "AL", rating: 4.9, specialty: "Dessert & roti", avatar: "" },
    { name: "Bima", initials: "BM", rating: 4.8, specialty: "Rice bowl", avatar: "" },
    { name: "Citra", initials: "CT", rating: 5.0, specialty: "Sayur & sup", avatar: "" },
  ];

  const chefMenus = [
    {
      id: "m1",
      name: "Nasi Goreng Kampung",
      price: 18000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrDJl4eExKIs9tSMl9Fw5QGB00vtQF8fkdP5O0VTWOGFM47kyZYec4BU9gXo78N71ITseJrIrUHCP8f9u_iP7gduv1-PYZGYa7WxNAO5wQkBTye_e-fzvGTX4ShwtPY0j_PwKn29addCu3_KTuBAp2zHrKI0NLJZV6kiS_rx8L76RiSMUGa1ZqTxvrGhWJPjdKTIMgzrJPLkxdRNrM1eahFepYRzCNUrWkXEbnEoJHXBPID_w-4-GBGB098",
    },
    {
      id: "m2",
      name: "Rice Bowl Ayam Teriyaki",
      price: 20000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrA5MrJFDZsaZwNAPgXuS68J2Eu6JTCfYB-1EJ5p4BKhESGY8dC1VaPJSLL0EMSTWzeBHoqxiKEDCRXQdZsFvi_gNTeYHUQvq53K8ceBGdyJNYmhsm7uSRZYGma3BEflHfWU3CTcZu8uPooeywif7xR6l_w4pvZY4XOU-FXXt2bMSvEEvuYZpAHZ8jG1lcKzP_7koRkMoYbf4E-PzhLU-u9XwcjmxMb8byxC_yd6H12EumqfznqC_QR2COIVCQ",
    },
    {
      id: "m3",
      name: "Tumis Kangkung & Tempe",
      price: 14000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrDvw8OPNsvUsDBz7YkJQbHTCXdvcefWKzdUn2F86IMspkvvcPheROC4LHls8W2NzeZ1MMEjDLc77raRnPFXV5VSWU2eHFzFwWbFBM2MFHHqdhiTAjIGbAqKNkLnaTqTrkbMIto-uFPQJmIyizQ1UvVG42C9ljCFnTAty0EUHNTiayBZBrAK4-iDSB1pDpoZiLyx51Poi2WS2X2J6CyujRLSwlGXD4KnESItvkC4anaaTRKBGt8X4XWHvjEO",
    },
    {
      id: "m4",
      name: "Mie Tek-Tek Kuah Spesial",
      price: 17000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrBr2LxfhO__OjvhvxcWJ8gE2Vx3j9JnoPsGWStXbTI2ig9p-umvccIvPQEMW8slnaOu8cuPwXVHME6hjJcIbYXQJgSHOolicxVilZ7i-abZtiH1PezbmOlJ28Vjk9FzEITaBzg2h4SGp8Ws_SQzk0lkh6WKHQSunZoqZetzLa4l_y6zNobQ9Bv68zcKMELXg-Pwr5hJ39MsbagTTgKz9EUX7rAKBZjSOrauEtuTAE-MWY_E8iICYQ",
    },
    {
      id: "m5",
      name: "Ayam Geprek Sambal Matah",
      price: 19000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrA5MrJFDZsaZwNAPgXuS68J2Eu6JTCfYB-1EJ5p4BKhESGY8dC1VaPJSLL0EMSTWzeBHoqxiKEDCRXQdZsFvi_gNTeYHUQvq53K8ceBGdyJNYmhsm7uSRZYGma3BEflHfWU3CTcZu8uPooeywif7xR6l_w4pvZY4XOU-FXXt2bMSvEEvuYZpAHZ8jG1lcKzP_7koRkMoYbf4E-PzhLU-u9XwcjmxMb8byxC_yd6H12EumqfznqC_QR2COIVCQ",
    },
    {
      id: "m6",
      name: "Soto Ayam Lamongan",
      price: 17000,
      image:
        "https://lh3.googleusercontent.com/aida/ALJJyrBr2LxfhO__OjvhvxcWJ8gE2Vx3j9JnoPsGWStXbTI2ig9p-umvccIvPQEMW8slnaOu8cuPwXVHME6hjJcIbYXQJgSHOolicxVilZ7i-abZtiH1PezbmOlJ28Vjk9FzEITaBzg2h4SGp8Ws_SQzk0lkh6WKHQSunZoqZetzLa4l_y6zNobQ9Bv68zcKMELXg-Pwr5hJ39MsbagTTgKz9EUX7rAKBZjSOrauEtuTAE-MWY_E8iICYQ",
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
  const [tipOrWage, setTipOrWage] = useState<number>(0);

  useEffect(() => {
    if (chefFromQuery) {
      setRequestKind("chef");
      setSelectedChef(chefFromQuery);
    }
  }, [chefFromQuery]);

  const handleSwitchKind = (kind: "publik" | "chef") => {
    setRequestKind(kind);
    if (kind === "publik") {
      setBahanSource("sendiri");
      if (tipOrWage === 0) setTipOrWage(15000);
    } else {
      setBahanSource("menu");
      if (tipOrWage === 15000) setTipOrWage(0);
    }
  };

  const handleSwitchBahan = (mode: "menu" | "sendiri") => {
    setBahanSource(mode);
    if (mode === "menu" && tipOrWage === 15000) setTipOrWage(0);
    if (mode === "sendiri" && tipOrWage === 0) setTipOrWage(15000);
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

  const taxFee = 500;
  const grandTotal =
    Math.max(0, tipOrWage) + (bahanSource === "menu" ? menuSubtotal : 0) + taxFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dishTitle =
      bahanSource === "menu"
        ? firstMenuName || "Nasi Goreng Kampung"
        : customDish.trim() || "Nasi telur dadar krispi";
    showToast(`Request "${dishTitle}" terkirim (${formatRp(grandTotal)})!`);
    router.push(
      `/pesanan/detail?mode=${requestKind === "chef" ? "tertentu" : "publik"}&chef=${encodeURIComponent(
        selectedChef
      )}`
    );
  };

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
            <h1 className="font-headline text-headline-lg">Buat request</h1>
            <p className="font-body text-body-md text-on-surface/80">
              Ceritakan masakan yang kamu mau.
            </p>
          </div>
        </div>
      </div>

      <form className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start" onSubmit={handleSubmit}>
        <div className="lg:col-span-7 bg-surface-container-lowest border border-outline rounded-3xl shadow-sm p-gutter-lg flex flex-col gap-gutter-lg">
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
              <div className="flex bg-sage-soft/60 border border-outline rounded-3xl p-gutter-md flex-col gap-gutter-sm">
                <div className="flex justify-between">
                  <span className="font-label text-label-sm">Pilih chef aktif (geser ke samping)</span>
                  <span className="font-body text-body-sm text-on-surface-variant">9 aktif</span>
                </div>
                <div className="grid grid-flow-col grid-rows-3 auto-cols-[240px] gap-gutter-sm overflow-x-auto pb-2">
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
              <div className="flex bg-surface-container-low border border-outline rounded-3xl p-gutter-md flex-col sm:flex-row gap-gutter-sm">
                <label className="flex-1 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">Pilih tanggal terima</span>
                  <input
                    type="date"
                    value={jadwalDate}
                    onChange={(e) => setJadwalDate(e.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
                  />
                </label>
                <label className="flex-1 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">Pilih jam terima</span>
                  <input
                    type="time"
                    value={jadwalTime}
                    onChange={(e) => setJadwalTime(e.target.value)}
                    className="w-full px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline font-body text-body-md focus:border-secondary focus:outline-none"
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
              <div className="flex bg-sage-soft/60 border border-outline rounded-3xl p-gutter-md flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm">
                    Menu tersedia dari <strong>{selectedChef}</strong>
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    6 menu · scroll ke bawah
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm max-h-[540px] overflow-y-auto pr-1.5 menu-scroll">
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
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-secondary-container text-on-secondary-container rounded-3xl p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm">Ringkasan biaya</h2>
          <label className="flex flex-col gap-gutter-xs">
            <span className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md">Upah untuk koki</span>
              {bahanSource === "menu" && (
                <span className="px-2 py-0.5 rounded-full bg-white/40 font-label text-label-sm">
                  Opsional
                </span>
              )}
            </span>
            <div className="relative flex items-center">
              <span className="absolute left-gutter-md font-label text-label-md text-on-surface-variant">
                Rp
              </span>
              <input
                type="number"
                min={0}
                value={tipOrWage}
                onChange={(e) => setTipOrWage(Math.max(0, Number(e.target.value) || 0))}
                placeholder="0 (opsional)"
                inputMode="numeric"
                className="w-full pl-11 pr-gutter-md py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline font-body text-body-md tabular-nums focus:outline-none"
              />
            </div>
            {bahanSource === "menu" && (
              <span className="font-body text-body-sm text-on-secondary-container/80">
                Harga menu sudah termasuk jasa masak; isi jika ingin memberi tip tambahan.
              </span>
            )}
          </label>
          <div className="bg-white/30 rounded-2xl p-gutter-md flex flex-col gap-1.5 font-body text-body-md">
            {bahanSource === "menu" && (
              <div className="flex justify-between">
                <span>Menu chef ({menuCount} porsi)</span>
                <span className="tabular-nums">{formatRp(menuSubtotal)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>
                Upah koki {bahanSource === "menu" && <span className="text-body-sm">(opsional)</span>}
              </span>
              <span className="tabular-nums">{formatRp(tipOrWage)}</span>
            </div>
            <div className="flex justify-between">
              <span>Pajak unggah request</span>
              <span className="tabular-nums">{formatRp(taxFee)}</span>
            </div>
            <div className="flex justify-between pt-1.5 border-t border-secondary/30 font-title text-title-md">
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
