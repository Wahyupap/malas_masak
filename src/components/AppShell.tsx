"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppContext";
import { BrandPotIcon, OrganicBackground, SafeImg } from "./BrandElements";
import { RoleToggleSwitch } from "./RoleToggleSwitch";

export function AppShell({ children }: { children: React.ReactNode }) {
  const rawPathname = usePathname();
  const pathname =
    rawPathname && rawPathname !== "/" ? rawPathname.replace(/\/+$/, "") : "/";
  const {
    roleMode,
    toggleRole,
    isSignedIn,
    chefReady,
    toggleChefReady,
    toastMessage,
    clearToast,
  } = useApp();

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 3500);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  const isAuthStandalone = pathname === "/masuk" || pathname === "/daftar-chef";

  const isKoki = roleMode === "koki";
  const wrapperBg = isKoki ? "bg-primary-container/45" : "bg-[#B9C6BA]/40";

  const danielNavAvatar =
    "https://lh3.googleusercontent.com/aida/ALJJyrDIW-4Zchrfyn2UVXR_Kn4-aYu8S6i_1gCTPaWKiNk0y0G0RdG0E6sONl9gvRIGweMmYQ-0YWxc9TApJajbJqk7cfwWxpFwd3iigRNwxu3kFPPxJDZMJycuFD1Eg6kMY_Mb9ciKgrobl7OaIHhpYFZuZXGohREFSlyAmal1kLpgSRWiOTwY3fQ58cFPrVBoAp7r262Gb2HipL_MbuTqzf1GB_JczWd1Cee2nO28UiCHdmEjaoaRCw";

  const navLinkClass = (active: boolean) => {
    if (active) {
      return isKoki
        ? "px-gutter-md py-2 rounded-full bg-koki-espresso text-surface-container-lowest font-label text-label-md whitespace-nowrap"
        : "px-gutter-md py-2 rounded-full bg-secondary text-on-secondary font-label text-label-md whitespace-nowrap";
    }
    return `px-gutter-md py-2 rounded-full text-on-surface-variant font-label text-label-md whitespace-nowrap ${
      isKoki ? "hover:bg-primary-container/50" : "hover:bg-surface-container-low"
    }`;
  };

  if (isAuthStandalone) {
    return (
      <div className="relative min-h-screen flex flex-col bg-[#B9C6BA]/40 overflow-x-hidden">
        <OrganicBackground roleMode={roleMode} />
        {children}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-koki-espresso text-surface-container-lowest px-4 py-3 rounded-2xl shadow-xl border border-primary/40 flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
              check_circle
            </span>
            <span className="font-body text-body-sm flex-1">{toastMessage}</span>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Tutup notifikasi"
              className="text-primary-container hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative min-h-screen flex flex-col pb-24 lg:pb-0 ${wrapperBg}`}>
      <OrganicBackground roleMode={roleMode} />

      <header className="sticky top-3 z-30 px-gutter-md sm:px-gutter-lg">
        <div
          className={`max-w-6xl mx-auto backdrop-blur border rounded-full shadow-sm pl-3 pr-3 py-2 flex items-center justify-between gap-gutter-md ${
            isKoki
              ? "bg-surface-container-lowest/95 border-primary/30"
              : "bg-surface-container-lowest/90 border-outline"
          }`}
        >
          <Link href="/" className="flex items-center gap-gutter-sm text-left">
            <div className="w-10 h-10 rounded-full bg-surface-container-low border border-outline flex items-center justify-center shrink-0">
              <BrandPotIcon />
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span className="font-headline text-headline-sm">malas masak</span>
              {isKoki && (
                <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  Mode Koki
                </span>
              )}
            </div>
          </Link>

          {isKoki ? (
            <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-gutter-sm">
              <Link href="/" className={navLinkClass(pathname === "/")}>
                Orderan
              </Link>
              <Link
                href="/pesanan"
                className={navLinkClass(pathname.startsWith("/pesanan"))}
              >
                Sedang Dimasak
              </Link>
              <Link
                href="/profil"
                className={`inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap ${
                  pathname === "/profil" || pathname === "/appeal-flag"
                    ? "bg-koki-espresso text-surface-container-lowest"
                    : "text-on-surface-variant hover:bg-primary-container/50"
                }`}
              >
                <SafeImg
                  src={danielNavAvatar}
                  alt="Foto Daniel"
                  fallbackText="DN"
                  className="w-6 h-6 rounded-full object-cover border border-primary/40 shrink-0"
                />
                Daniel
              </Link>
            </nav>
          ) : (
            <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-gutter-sm">
              <Link href="/" className={navLinkClass(pathname === "/")}>
                Beranda
              </Link>
              <Link href="/koki" className={navLinkClass(pathname === "/koki")}>
                Koki
              </Link>
              <Link
                href="/buat-request"
                className={navLinkClass(pathname === "/buat-request")}
              >
                Buat Request
              </Link>
              <Link
                href="/pesanan"
                className={navLinkClass(pathname.startsWith("/pesanan"))}
              >
                Pesanan
              </Link>
              {isSignedIn ? (
                <Link
                  href="/profil"
                  className={`inline-flex items-center gap-1.5 pl-1.5 pr-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap ${
                    pathname === "/profil" || pathname === "/appeal-flag"
                      ? "bg-secondary text-on-secondary"
                      : "text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-sage-soft text-secondary text-[11px] font-bold flex items-center justify-center">
                    SA
                  </span>
                  Salsa
                </Link>
              ) : (
                <Link href="/masuk" className={navLinkClass(false)}>
                  Masuk
                </Link>
              )}
            </nav>
          )}

          <div className="flex items-center gap-gutter-sm">
            <RoleToggleSwitch roleMode={roleMode} onToggle={toggleRole} />
            <div
              className={`hidden md:flex items-center gap-gutter-xs px-3 py-1.5 rounded-full ${
                isKoki
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-sage-soft text-on-secondary-container"
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-md">Dorm PIB</span>
            </div>
            {isKoki ? (
              <button
                type="button"
                onClick={toggleChefReady}
                className={`inline-flex items-center gap-1.5 px-gutter-md py-2 rounded-full font-label text-label-md shadow-sm whitespace-nowrap cursor-pointer transition-colors ${
                  chefReady
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant border border-outline"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    chefReady ? "bg-koki-espresso animate-pulse" : "bg-on-surface-variant"
                  }`}
                  aria-hidden="true"
                />
                <span>{chefReady ? "Siap masak" : "Istirahat"}</span>
              </button>
            ) : (
              <Link
                href="/buat-request"
                className="px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md shadow-sm whitespace-nowrap hover:brightness-105"
              >
                Minta masakin
              </Link>
            )}
          </div>
        </div>
      </header>

      {children}

      <footer
        className={`hidden lg:block relative z-10 ${
          isKoki
            ? "bg-primary-container text-on-primary-container"
            : "bg-secondary-container text-on-secondary-container"
        }`}
      >
        <div className="max-w-6xl mx-auto px-gutter-xl py-gutter-md flex items-center justify-between font-body text-body-sm">
          <span>
            {isKoki ? "© malas masak · Mode Koki · Dorm PIB" : "© malas masak · Dorm PIB"}
          </span>
          <span>Komunitas Masak Mahasiswa Seni Kuliner</span>
        </div>
      </footer>

      <nav
        aria-label="Navigasi bawah"
        className={`lg:hidden fixed bottom-3 inset-x-3 z-30 bg-surface-container-lowest/95 backdrop-blur border rounded-full shadow-lg overflow-hidden ${
          isKoki ? "border-primary/30" : "border-outline"
        }`}
      >
        {isKoki ? (
          <div className="grid grid-cols-3">
            <Link
              href="/"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname === "/" ? "bg-koki-espresso text-surface-container-lowest" : ""
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                skillet
              </span>
              Orderan
            </Link>
            <Link
              href="/pesanan"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname.startsWith("/pesanan")
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : ""
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                receipt_long
              </span>
              Dimasak
            </Link>
            <Link
              href="/profil"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname === "/profil" ? "bg-koki-espresso text-surface-container-lowest" : ""
              }`}
            >
              <SafeImg
                src={danielNavAvatar}
                alt="Foto Daniel"
                fallbackText="DN"
                className="w-5 h-5 rounded-full object-cover border border-primary/40 shrink-0"
              />
              Daniel
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-3">
            <Link
              href="/"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname === "/" ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                home
              </span>
              Beranda
            </Link>
            <Link
              href="/pesanan"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname.startsWith("/pesanan") ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                receipt_long
              </span>
              Pesanan
            </Link>
            <Link
              href="/profil"
              className={`py-3 flex items-center justify-center gap-gutter-xs font-label text-label-md ${
                pathname === "/profil" ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              Profil
            </Link>
          </div>
        )}
      </nav>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 max-w-sm bg-koki-espresso text-surface-container-lowest px-4 py-3 rounded-2xl shadow-xl border border-primary/40 flex items-center gap-3"
        >
          <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
            check_circle
          </span>
          <span className="font-body text-body-sm flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Tutup notifikasi"
            className="text-primary-container hover:text-white cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
