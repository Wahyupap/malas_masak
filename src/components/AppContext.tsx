"use client";

import React, { createContext, useContext, useState } from "react";
import type { RoleMode } from "./BrandElements";

export type { RoleMode };

interface AppContextValue {
  roleMode: RoleMode;
  setRoleMode: (mode: RoleMode) => void;
  toggleRole: () => void;
  isSignedIn: boolean;
  setIsSignedIn: (signedIn: boolean) => void;
  chefReady: boolean;
  toggleChefReady: () => void;
  pemesanRoom: string;
  setPemesanRoom: (room: string) => void;
  chefRoom: string;
  setChefRoom: (room: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [roleMode, setRoleModeState] = useState<RoleMode>("pemesan");
  const [isSignedIn, setIsSignedIn] = useState<boolean>(true);
  const [chefReady, setChefReady] = useState<boolean>(true);
  const [pemesanRoom, setPemesanRoom] = useState<string>("Asrama Melati · B105");
  const [chefRoom, setChefRoom] = useState<string>("Asrama Melati · B204");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const clearToast = () => {
    setToastMessage(null);
  };

  const setRoleMode = (mode: RoleMode) => {
    setRoleModeState(mode);
  };

  const toggleRole = () => {
    const next: RoleMode = roleMode === "pemesan" ? "koki" : "pemesan";
    setRoleModeState(next);
    showToast(
      next === "koki"
        ? "Beralih ke Mode Koki (Daniel)"
        : "Beralih ke Mode Pemesan (Salsa)"
    );
  };

  const toggleChefReady = () => {
    const next = !chefReady;
    setChefReady(next);
    showToast(
      next
        ? "Status Siap Masak diaktifkan! Orderan baru akan masuk."
        : "Status Siap Masak dimatikan sementara untuk istirahat."
    );
  };

  return (
    <AppContext.Provider
      value={{
        roleMode,
        setRoleMode,
        toggleRole,
        isSignedIn,
        setIsSignedIn,
        chefReady,
        toggleChefReady,
        pemesanRoom,
        setPemesanRoom,
        chefRoom,
        setChefRoom,
        toastMessage,
        showToast,
        clearToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
