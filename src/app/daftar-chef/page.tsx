"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/AppContext";

export default function DaftarChefPage() {
  const router = useRouter();
  const { setIsSignedIn, setRoleMode, showToast } = useApp();

  // Inline dummy default form values
  const [email, setEmail] = useState("salsa@kampus.ac.id");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [specialties, setSpecialties] = useState<string[]>(["Nasi & tumisan", "Mie & sup"]);
  const [customSpec, setCustomSpec] = useState("");
  const [fileName, setFileName] = useState(
    "Belum ada file dipilih (PDF/DOC/JPG/PNG · maks 10 MB)"
  );
  const [submitted, setSubmitted] = useState(false);

  const toggleSpec = (s: string) => {
    setSpecialties((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  return (
    <div className="relative z-10 flex-1 flex items-center justify-center px-gutter-md sm:px-gutter-lg py-6 sm:py-gutter-xl">
      <main className="w-full max-w-2xl flex flex-col gap-gutter-lg">
        <div className="flex items-start sm:items-center gap-gutter-md">
          <Link
            href="/"
            aria-label="Kembali"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </Link>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage-soft text-secondary font-label text-label-sm mb-1">
              Seni Kuliner · Dorm PIB
            </span>
            <h1 className="font-headline text-headline-md sm:text-headline-lg">
              Verifikasi Daftar Jadi Chef
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Lengkapi verifikasi akun mahasiswa dan unggah portofolio masakmu.
            </p>
          </div>
        </div>

        {submitted && (
          <div className="rounded-3xl bg-sage-soft border border-secondary p-4 sm:p-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-secondary text-[28px] shrink-0" aria-hidden="true">
                verified
              </span>
              <div>
                <p className="font-title text-title-md text-on-secondary-container">
                  Pendaftaran chef berhasil dikirim!
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Tim verifikasi Dorm PIB akan menyetujui dalam 1x24 jam. Kamu sudah bisa coba Mode Koki sekarang.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSignedIn(true);
                setRoleMode("koki");
                showToast("Mode Koki dibuka! Selamat memasak di Dorm PIB.");
                router.push("/");
              }}
              className="w-full sm:w-auto text-center px-gutter-md py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm cursor-pointer"
            >
              Masuk Mode Koki
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="bg-surface-container-lowest border border-outline rounded-3xl sm:rounded-[36px] shadow-xl p-5 sm:p-gutter-xl flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Konfirmasi Email Kampus</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-gutter-md py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Konfirmasi Password Akun</span>
            <div className="relative flex items-center">
              <input
                type={showPw ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password akunmu"
                className="w-full pl-gutter-md pr-12 py-3 rounded-full border border-outline bg-surface-container-lowest focus:border-secondary focus:outline-none"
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

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Spesialisasi masakan (pilih lebih dari satu)</span>
            <div className="flex flex-wrap gap-2">
              {["Nasi & tumisan", "Mie & sup", "Camilan", "Menu sehat", "Sambal & lauk", "Dessert"].map(
                (spec) => {
                  const active = specialties.includes(spec);
                  return (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => toggleSpec(spec)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                        active
                          ? "bg-secondary text-on-secondary border-secondary"
                          : "bg-surface-container-lowest border-outline text-on-surface"
                      }`}
                    >
                      {spec}
                    </button>
                  );
                }
              )}
            </div>
            <input
              type="text"
              value={customSpec}
              onChange={(e) => setCustomSpec(e.target.value)}
              placeholder="Detail spesialisasi tambahan (opsional). Contoh: Masakan Jepang"
              className="mt-1 w-full px-gutter-md py-2.5 rounded-full border border-outline bg-surface-container-lowest font-body text-body-sm focus:border-secondary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Unggah CV / Portofolio Masak</span>
            <label className="rounded-2xl border-2 border-dashed border-outline hover:border-secondary bg-surface-container-low/50 p-4 flex items-center gap-gutter-sm cursor-pointer">
              <input
                type="file"
                accept=".pdf,.doc,.docx,image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setFileName(file.name);
                }}
              />
              <span className="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  upload_file
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-label text-label-sm text-on-surface truncate">
                  {fileName}
                </span>
                <span className="block font-body text-body-sm text-on-surface-variant">
                  Portofolio foto hidangan atau pengalaman dapur kampus
                </span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-surface-container-lowest border border-outline font-label text-label-sm shrink-0">
                Pilih File
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-4 rounded-full bg-primary text-on-primary font-headline text-label-lg shadow-[0_10px_20px_-8px_rgba(218,123,69,.7)] cursor-pointer"
          >
            Kirim pengajuan chef
          </button>
        </form>
      </main>
    </div>
  );
}
