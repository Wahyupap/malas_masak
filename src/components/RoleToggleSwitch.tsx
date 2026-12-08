"use client";

import React from "react";
import type { RoleMode } from "./BrandElements";

export function RoleToggleSwitch({
  roleMode,
  onToggle,
}: {
  roleMode: RoleMode;
  onToggle: () => void;
}) {
  const isKoki = roleMode === "koki";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isKoki}
      onClick={onToggle}
      aria-label={
        isKoki
          ? "Mode Koki aktif, klik untuk ganti ke Mode Pemesan"
          : "Mode Pemesan aktif, klik untuk ganti ke Mode Koki"
      }
      className={`group inline-flex items-center gap-1.5 p-0.5 sm:p-1 sm:pr-2.5 rounded-full border transition-colors duration-state-change cursor-pointer shrink-0 ${
        isKoki
          ? "bg-primary-container/80 border-primary/35 hover:border-primary/60"
          : "bg-sage-soft/70 border-secondary/25 hover:border-secondary/50"
      }`}
    >
      <span
        className={`relative inline-flex items-center w-[52px] sm:w-[68px] h-7 sm:h-8 p-0.5 sm:p-1 rounded-full border shadow-inner overflow-hidden shrink-0 ${
          isKoki
            ? "justify-end bg-koki-espresso border-primary/40"
            : "justify-start bg-sage-soft border-secondary/30"
        }`}
      >
        {isKoki ? (
          <svg
            aria-hidden="true"
            className="absolute left-1.5 sm:left-2 top-1 sm:top-1.5 w-6 sm:w-7 h-5 text-primary-container pointer-events-none"
            viewBox="0 0 28 20"
            fill="currentColor"
          >
            <circle cx="5" cy="6" r="1.2" opacity="0.85" />
            <circle cx="12" cy="4" r="1" opacity="0.65" />
            <circle cx="8" cy="14" r="1.3" fill="#DA7B45" opacity="0.9" />
            <circle cx="15" cy="11" r="0.9" opacity="0.7" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            className="absolute right-1 sm:right-1.5 top-1 sm:top-1.5 w-6 sm:w-7 h-5 text-surface-container-lowest/90 pointer-events-none"
            viewBox="0 0 28 20"
            fill="currentColor"
          >
            <circle cx="18" cy="11" r="4" />
            <circle cx="22" cy="12" r="3" />
            <circle cx="14" cy="12" r="2.5" />
            <circle cx="7" cy="5" r="1.5" opacity="0.7" />
          </svg>
        )}
        <span
          className={`relative z-10 w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-sm flex items-center justify-center transition-transform duration-state-change ${
            isKoki ? "bg-primary text-on-primary" : "bg-secondary text-on-secondary"
          }`}
        >
          {isKoki ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 3a4 4 0 0 0-3.74 2.58A3.5 3.5 0 0 0 4 9c0 1.48.92 2.75 2.22 3.26V17a1 1 0 0 0 1 1h9.56a1 1 0 0 0 1-1v-4.74A3.5 3.5 0 0 0 20 9a3.5 3.5 0 0 0-4.26-3.42A4 4 0 0 0 12 3Zm-4 16v2h8v-2H8Z" />
            </svg>
          ) : (
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              school
            </span>
          )}
        </span>
      </span>
      <span
        className={`hidden sm:inline font-label text-label-sm ${
          isKoki ? "text-on-primary-container" : "text-on-secondary-container"
        }`}
      >
        {isKoki ? "Koki" : "Pemesan"}
      </span>
    </button>
  );
}
