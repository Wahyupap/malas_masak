import React from "react";
export { SafeImg } from "./SafeImg";

export type RoleMode = "pemesan" | "koki";

export function formatRp(n: number) {
  return `Rp ${n.toLocaleString("id-ID")}`;
}

export function BrandPotIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="29" cy="21" r="2.8" fill="#FCF9F4" stroke="#252420" strokeWidth="2.6" />
      <path
        d="M16 32C18 25.5 23 23 29 23C35 23 40 25.5 42 32H16Z"
        fill="#FCF9F4"
        stroke="#252420"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 34.5H14M44 34.5H48.5"
        stroke="#252420"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M14 32H44V42C44 47.5 39.5 52 34 52H24C18.5 52 14 47.5 14 42V32Z"
        fill="#DA7B45"
        stroke="#252420"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M20 40.5C21.5 42.3 24 42.3 25.5 40.5"
        stroke="#252420"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M32.5 40.5C34 42.3 36.5 42.3 38 40.5"
        stroke="#252420"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M27.2 45.2C28.2 46.4 29.8 46.4 30.8 45.2"
        stroke="#252420"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M35 16H42L35 23H42"
        stroke="#252420"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45 9.5H50.5L45 15H50.5"
        stroke="#252420"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrganicBackground({ roleMode }: { roleMode: RoleMode }) {
  const isKoki = roleMode === "koki";
  return (
    <>
      <svg
        aria-hidden="true"
        className={`absolute -top-10 -left-24 w-[640px] max-w-none pointer-events-none ${
          isKoki ? "text-primary/15" : "text-secondary-container/30"
        }`}
        viewBox="0 0 600 500"
        fill="currentColor"
      >
        <path d="M0 0H520C560 120 470 190 380 230C290 270 270 380 150 410C70 430 20 380 0 330Z" />
      </svg>
      <svg
        aria-hidden="true"
        className={`absolute top-[300px] -right-32 w-[560px] max-w-none pointer-events-none hidden md:block ${
          isKoki ? "text-primary-container/90" : "text-primary-container/70"
        }`}
        viewBox="0 0 500 500"
        fill="currentColor"
      >
        <path d="M250 20C380 0 500 110 480 250C460 390 340 500 210 470C80 440 0 320 40 200C70 110 150 35 250 20Z" />
      </svg>
    </>
  );
}
