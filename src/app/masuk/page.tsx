"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, type RoleMode } from "@/components/AppContext";
import { BrandPotIcon } from "@/components/BrandElements";

export default function MasukPage() {
  const router = useRouter();
  const { setIsSignedIn, setRoleMode, showToast } = useApp();

  // Inline dummy default account values
  const [tab, setTab] = useState<"masuk" | "daftar">("daftar");
  const [nama, setNama] = useState("Salsa");
  const [nim, setNim] = useState("2024103118");
  const [email, setEmail] = useState("salsa@kampus.ac.id");
  const [phone, setPhone] = useState("+6288769670911");
  const [password, setPassword] = useState("sandi12345");
  const [confirmPw, setConfirmPw] = useState("sandi12345");
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [dorm, setDorm] = useState("Asrama Melati");
  const [initialRole, setInitialRole] = useState<RoleMode>("pemesan");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !password.trim()) {
      setErrorMsg("Nomor HP dan password wajib diisi.");
      return;
    }
    if (tab === "daftar" && password !== confirmPw) {
      setErrorMsg("Konfirmasi password tidak cocok.");
      return;
    }
    setErrorMsg("");
    setIsSignedIn(true);
    setRoleMode(initialRole);
    const displayName = nama.trim() || "Salsa";
    showToast(
      tab === "daftar"
        ? `Selamat datang, ${displayName}! Akun mahasiswa PIB siap digunakan.`
        : `Berhasil masuk kembali sebagai ${initialRole === "koki" ? "Daniel" : displayName}.`
    );
    router.push("/");
  };

  return (
    <div className="relative z-10 flex-1 flex items-center justify-center px-gutter-md sm:px-gutter-lg py-6 sm:py-gutter-xl">
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <section className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            Kembali ke beranda
          </Link>
          <div className="flex items-center gap-gutter-sm">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest border border-outline flex items-center justify-center shadow-sm">
              <BrandPotIcon />
            </div>
            <span className="font-headline text-headline-md">malas masak</span>
          </div>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-balance">
            Malas masak? Biar temanmu yang{" "}
            <span className="relative inline-block text-secondary">
              masakin
              <svg aria-hidden="true" className="absolute left-0 -bottom-2 w-full" viewBox="0 0 200 12" fill="none">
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
            Masuk pakai nomor HP-mu untuk pesan makanan dari mahasiswa Seni Kuliner atau ambil request masak.
          </p>
          <ul className="hidden lg:flex flex-col gap-gutter-sm pt-gutter-xs">
            <li className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline shadow-sm self-start">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                verified_user
              </span>
              <span className="font-body text-body-md">Terverifikasi NIM database kampus (PIB)</span>
            </li>
            <li className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline shadow-sm self-start lg:ml-6">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                lock
              </span>
              <span className="font-body text-body-md">Pembayaran escrow aman sampai makanan tiba</span>
            </li>
            <li className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline shadow-sm self-start">
              <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-body text-body-md">Nota belanja bahan transparan</span>
            </li>
          </ul>
        </section>

        <section className="lg:col-span-6 w-full max-w-md mx-auto">
          <article className="bg-surface-container-lowest border border-outline rounded-3xl sm:rounded-[36px] shadow-xl p-5 sm:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-surface-container-low border border-outline" role="tablist">
              {(["masuk", "daftar"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={tab === m}
                  onClick={() => {
                    setTab(m);
                    setErrorMsg("");
                  }}
                  className={`py-2.5 rounded-full font-label text-label-md capitalize cursor-pointer ${
                    tab === m ? "bg-secondary text-on-secondary" : "text-on-surface-variant"
                  }`}
                >
                  {m === "masuk" ? "Masuk" : "Daftar"}
                </button>
              ))}
            </div>

            {errorMsg && (
              <div className="rounded-2xl bg-error-container text-error px-3.5 py-2.5 font-body text-body-sm">
                {errorMsg}
              </div>
            )}

            <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit}>
              {tab === "daftar" && (
                <>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">Nama</span>
                    <input
                      type="text"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Contoh: Salsa"
                      className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">NIM</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={nim}
                      onChange={(e) => setNim(e.target.value)}
                      placeholder="Contoh: 2024103045"
                      className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest tabular-nums focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Contoh: salsa@kampus.ac.id"
                      className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                    />
                  </label>
                </>
              )}

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md">Nomor HP</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contoh: +6288769670911"
                  className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest tabular-nums focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md">Password</span>
                <div className="relative flex items-center">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full pl-gutter-md pr-12 py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label="Tampilkan password"
                    className="absolute right-3 text-on-surface-variant cursor-pointer"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {showPw ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </label>

              {tab === "daftar" && (
                <>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">Konfirmasi Password</span>
                    <div className="relative flex items-center">
                      <input
                        type={showConfirmPw ? "text" : "password"}
                        value={confirmPw}
                        onChange={(e) => setConfirmPw(e.target.value)}
                        placeholder="Ulangi password"
                        className="w-full pl-gutter-md pr-12 py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPw((s) => !s)}
                        aria-label="Tampilkan konfirmasi password"
                        className="absolute right-3 text-on-surface-variant cursor-pointer"
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          {showConfirmPw ? "visibility_off" : "visibility"}
                        </span>
                      </button>
                    </div>
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">Asrama Dorm PIB</span>
                    <select
                      value={dorm}
                      onChange={(e) => setDorm(e.target.value)}
                      className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:outline-none"
                    >
                      <option>Asrama Melati</option>
                      <option>Asrama Anggrek</option>
                      <option>Asrama Cempaka</option>
                      <option>Asrama Kenanga</option>
                    </select>
                  </label>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md">Peran awal</span>
                    <div className="flex gap-2">
                      {(["pemesan", "koki"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setInitialRole(r)}
                          className={`flex-1 py-2.5 rounded-full border font-label text-label-sm capitalize cursor-pointer ${
                            initialRole === r
                              ? "bg-secondary text-on-secondary border-secondary"
                              : "bg-surface-container-lowest border-outline text-on-surface"
                          }`}
                        >
                          {r === "pemesan" ? "Pemesan" : "Koki"}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)] cursor-pointer hover:brightness-105"
              >
                {tab === "daftar" ? "Daftar & masuk" : "Masuk sekarang"}
              </button>
            </form>
          </article>
        </section>
      </main>
    </div>
  );
}
