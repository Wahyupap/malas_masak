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

  const danielNavAvatar = "/images/chef-daniel.jpg";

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
      <div className="relative min-h-screen flex flex-col bg-[#B9C6BA]/40 overflow-x-clip">
        <OrganicBackground roleMode={roleMode} />
        {children}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 sm:max-w-sm bg-koki-espresso text-surface-container-lowest px-4 py-3 rounded-2xl shadow-xl border border-primary/40 flex items-center gap-3"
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
    <div className={`relative min-h-screen flex flex-col pb-20 lg:pb-0 overflow-x-clip ${wrapperBg}`}>
      <OrganicBackground roleMode={roleMode} />

      <header className="sticky top-2 sm:top-3 z-30 px-3 sm:px-gutter-lg">
        <div
          className={`max-w-6xl mx-auto backdrop-blur border rounded-full shadow-sm pl-2 pr-2 sm:pl-3 sm:pr-3 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-gutter-md ${
            isKoki
              ? "bg-surface-container-lowest/95 border-primary/30"
              : "bg-surface-container-lowest/90 border-outline"
          }`}
        >
          <Link href="/" className="flex items-center gap-1.5 sm:gap-gutter-sm text-left min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-surface-container-low border border-outline flex items-center justify-center shrink-0">
              <BrandPotIcon />
            </div>
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="font-headline text-[15px] sm:text-headline-sm whitespace-nowrap">
                malas masak
              </span>
              {isKoki && (
                <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm whitespace-nowrap">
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

          <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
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
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-gutter-md py-1.5 sm:py-2 rounded-full font-label text-xs sm:text-label-md shadow-sm whitespace-nowrap cursor-pointer transition-colors ${
                  chefReady
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant border border-outline"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    chefReady ? "bg-koki-espresso animate-pulse" : "bg-on-surface-variant"
                  }`}
                  aria-hidden="true"
                />
                <span>{chefReady ? "Siap masak" : "Istirahat"}</span>
              </button>
            ) : (
              <Link
                href="/buat-request"
                className="px-2.5 sm:px-gutter-md py-1.5 sm:py-2 rounded-full bg-primary text-on-primary font-label text-xs sm:text-label-md shadow-sm whitespace-nowrap hover:brightness-105"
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
        className={`lg:hidden fixed bottom-2 inset-x-2.5 sm:bottom-3 sm:inset-x-3 z-30 bg-surface-container-lowest/95 backdrop-blur border rounded-full shadow-lg overflow-hidden ${
          isKoki ? "border-primary/30" : "border-outline"
        }`}
      >
        {isKoki ? (
          <div className="grid grid-cols-3">
            <Link
              href="/"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname === "/" ? "bg-koki-espresso text-surface-container-lowest" : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                skillet
              </span>
              <span>Orderan</span>
            </Link>
            <Link
              href="/pesanan"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname.startsWith("/pesanan")
                  ? "bg-koki-espresso text-surface-container-lowest"
                  : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                receipt_long
              </span>
              <span>Dimasak</span>
            </Link>
            <Link
              href="/profil"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname === "/profil" ? "bg-koki-espresso text-surface-container-lowest" : ""
              }`}
            >
              <SafeImg
                src={danielNavAvatar}
                alt="Foto Daniel"
                fallbackText="DN"
                className="w-5 h-5 rounded-full object-cover border border-primary/40 shrink-0"
              />
              <span>Daniel</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-4">
            <Link
              href="/"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname === "/" ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                home
              </span>
              <span>Beranda</span>
            </Link>
            <Link
              href="/koki"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname === "/koki" ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                restaurant_menu
              </span>
              <span>Koki</span>
            </Link>
            <Link
              href="/pesanan"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname.startsWith("/pesanan") ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                receipt_long
              </span>
              <span>Pesanan</span>
            </Link>
            <Link
              href="/profil"
              className={`min-h-[48px] py-2 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs font-label text-[11px] sm:text-label-md ${
                pathname === "/profil" ? "bg-secondary text-on-secondary" : ""
              }`}
            >
              <span className="material-symbols-outlined text-[20px] sm:text-title-md" aria-hidden="true">
                person
              </span>
              <span>Profil</span>
            </Link>
          </div>
        )}
      </nav>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 inset-x-3 sm:inset-x-auto lg:bottom-6 sm:right-6 z-50 sm:max-w-sm bg-koki-espresso text-surface-container-lowest px-4 py-3 rounded-2xl shadow-xl border border-primary/40 flex items-center gap-3"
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
