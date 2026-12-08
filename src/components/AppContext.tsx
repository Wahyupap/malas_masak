"use client";

import React, { createContext, useContext, useState } from "react";
import type { RoleMode } from "./BrandElements";

export type { RoleMode };

export type OrderStatus =
  | "open"
  | "waiting_chef"
  | "cooking"
  | "ready"
  | "delivered"
  | "completed"
  | "cancelled";

export interface OrderRequest {
  orderCode: string;
  title: string;
  category: string;
  icon: string;
  iconWrap: string;
  timeLabel: string;
  timeClass: string;
  dorm: string;
  room: string;
  deliverTo: string;
  requestKind: "publik" | "chef";
  selectedChef?: string;
  approvedChef?: string;
  bahanMode: string;
  bahanDetail?: string;
  notes: string;
  menuSubtotal: number;
  menuCount: number;
  wage: number;
  taxFee: number;
  total: number;
  customerName: string;
  customerInitials: string;
  customerWa: string;
  status: OrderStatus;
  tags: Array<"urgent" | "belanja" | "tersedia">;
  eta?: string;
  applicantsCount: number;
  createdAt: string;
}

export interface CreateRequestInput {
  title: string;
  category: string;
  icon: string;
  deliverTo: string;
  requestKind: "publik" | "chef";
  selectedChef?: string;
  timeLabel: string;
  isUrgent: boolean;
  bahanSource: "menu" | "sendiri";
  bahanDetail?: string;
  notes: string;
  menuSubtotal: number;
  menuCount: number;
  wage: number;
  taxFee: number;
  total: number;
}

const INITIAL_REQUESTS: OrderRequest[] = [
  {
    orderCode: "#MM-208",
    title: "Nasi telur dadar krispi & sambal terasi",
    category: "Nasi & lauk",
    icon: "rice_bowl",
    iconWrap: "bg-primary-container text-primary",
    timeLabel: "Secepatnya",
    timeClass: "text-secondary",
    dorm: "Asrama Melati",
    room: "B204",
    deliverTo: "Asrama Melati · B204",
    requestKind: "publik",
    bahanMode: "Koki belanja",
    notes: "Telur dadar digoreng garing, sambal terasi dipisah, nasi hangat porsi sedang.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 15000,
    taxFee: 500,
    total: 15500,
    customerName: "Salsa",
    customerInitials: "SA",
    customerWa: "6281234567810",
    status: "open",
    tags: ["urgent", "belanja"],
    applicantsCount: 3,
    createdAt: "Baru saja",
  },
  {
    orderCode: "#MM-209",
    title: "Sup ayam jahe hangat, tanpa micin",
    category: "Mie & sup",
    icon: "ramen_dining",
    iconWrap: "bg-sage-soft text-secondary",
    timeLabel: "19:30 WIB",
    timeClass: "text-on-surface-variant tabular-nums",
    dorm: "Asrama Anggrek",
    room: "A112",
    deliverTo: "Asrama Anggrek · A112",
    requestKind: "publik",
    bahanMode: "Bahan tersedia",
    bahanDetail: "Ayam fillet 250g, jahe segar, daun bawang, wortel",
    notes: "Jahe agak banyak untuk hangat di badan, tanpa penyedap rasa tambahan.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 18000,
    taxFee: 500,
    total: 18500,
    customerName: "Rizky",
    customerInitials: "RZ",
    customerWa: "6281234567830",
    status: "open",
    tags: ["tersedia"],
    applicantsCount: 2,
    createdAt: "5 menit lalu",
  },
  {
    orderCode: "#MM-210",
    title: "Pisang goreng keju cokelat 2 porsi",
    category: "Camilan",
    icon: "bakery_dining",
    iconWrap: "bg-primary-container text-primary",
    timeLabel: "Secepatnya",
    timeClass: "text-secondary",
    dorm: "Asrama Melati",
    room: "B308",
    deliverTo: "Asrama Melati · B308",
    requestKind: "publik",
    bahanMode: "Koki belanja",
    notes: "Topping cokelat dan keju parut dipisah di wadah kecil.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 12000,
    taxFee: 500,
    total: 12500,
    customerName: "Tari",
    customerInitials: "TR",
    customerWa: "6281234567831",
    status: "open",
    tags: ["urgent", "belanja"],
    applicantsCount: 1,
    createdAt: "8 menit lalu",
  },
  {
    orderCode: "#MM-211",
    title: "Ayam geprek sambal matah",
    category: "Nasi & lauk",
    icon: "lunch_dining",
    iconWrap: "bg-primary-container text-primary",
    timeLabel: "Secepatnya",
    timeClass: "text-secondary",
    dorm: "Asrama Cempaka",
    room: "C105",
    deliverTo: "Asrama Cempaka · C105",
    requestKind: "publik",
    bahanMode: "Koki belanja",
    notes: "Level 3 pedas, nasi pulen hangat, timun potong.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 17000,
    taxFee: 500,
    total: 17500,
    customerName: "Bima",
    customerInitials: "BM",
    customerWa: "6281234567832",
    status: "open",
    tags: ["urgent", "belanja"],
    applicantsCount: 2,
    createdAt: "12 menit lalu",
  },
  {
    orderCode: "#MM-212",
    title: "Indomie tek-tek kuah pedas",
    category: "Mie & sup",
    icon: "soup_kitchen",
    iconWrap: "bg-sage-soft text-secondary",
    timeLabel: "20:00 WIB",
    timeClass: "text-on-surface-variant tabular-nums",
    dorm: "Asrama Melati",
    room: "B110",
    deliverTo: "Asrama Melati · B110",
    requestKind: "publik",
    bahanMode: "Bahan tersedia",
    bahanDetail: "2 bungkus mie instan, 1 telur, sawi hijau",
    notes: "Kuah jangan terlalu banyak, tambah telur orak-arik.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 10000,
    taxFee: 500,
    total: 10500,
    customerName: "Nadia",
    customerInitials: "ND",
    customerWa: "6281234567833",
    status: "open",
    tags: ["tersedia"],
    applicantsCount: 1,
    createdAt: "16 menit lalu",
  },
  {
    orderCode: "#MM-213",
    title: "Tumis brokoli lada hitam",
    category: "Menu sehat",
    icon: "eco",
    iconWrap: "bg-sage-soft text-secondary",
    timeLabel: "20:30 WIB",
    timeClass: "text-on-surface-variant tabular-nums",
    dorm: "Asrama Anggrek",
    room: "A302",
    deliverTo: "Asrama Anggrek · A302",
    requestKind: "publik",
    bahanMode: "Koki belanja",
    notes: "Brokoli masih renyah, saus lada hitam jangan terlalu asin.",
    menuSubtotal: 0,
    menuCount: 0,
    wage: 20000,
    taxFee: 500,
    total: 20500,
    customerName: "Laras",
    customerInitials: "LR",
    customerWa: "6281234567834",
    status: "open",
    tags: ["belanja"],
    applicantsCount: 2,
    createdAt: "20 menit lalu",
  },
  {
    orderCode: "#MM-204",
    title: "Nasi goreng kampung + telur mata sapi",
    category: "Nasi & lauk",
    icon: "rice_bowl",
    iconWrap: "bg-primary-container text-primary",
    timeLabel: "19:30 WIB",
    timeClass: "text-secondary",
    dorm: "Asrama Melati",
    room: "B105",
    deliverTo: "Asrama Melati · B105",
    requestKind: "chef",
    selectedChef: "Gwen",
    approvedChef: "Gwen",
    bahanMode: "Menu chef",
    notes: "Tidak pedas, tambah telur mata sapi setengah matang, tanpa kerupuk.",
    menuSubtotal: 18500,
    menuCount: 1,
    wage: 15000,
    taxFee: 2000,
    total: 35500,
    customerName: "Salsa",
    customerInitials: "SA",
    customerWa: "6281234567810",
    status: "cooking",
    tags: ["belanja"],
    eta: "19:30 WIB",
    applicantsCount: 1,
    createdAt: "18:45 WIB",
  },
  {
    orderCode: "#MM-201",
    title: "Tumis kangkung ayam",
    category: "Menu sehat",
    icon: "eco",
    iconWrap: "bg-sage-soft text-secondary",
    timeLabel: "19:15 WIB",
    timeClass: "text-on-surface-variant tabular-nums",
    dorm: "Asrama Anggrek",
    room: "A205",
    deliverTo: "Asrama Anggrek · A205",
    requestKind: "chef",
    selectedChef: "Daniel",
    approvedChef: "Daniel",
    bahanMode: "Menu chef",
    notes: "Kuah tumis sedikit saja, bawang putih agak wangi.",
    menuSubtotal: 18000,
    menuCount: 1,
    wage: 18000,
    taxFee: 500,
    total: 36500,
    customerName: "Kevin",
    customerInitials: "KV",
    customerWa: "6281234567813",
    status: "ready",
    tags: ["tersedia"],
    eta: "19:15 WIB",
    applicantsCount: 1,
    createdAt: "18:20 WIB",
  },
];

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
  requests: OrderRequest[];
  selectedOrderCode: string;
  setSelectedOrderCode: (code: string) => void;
  getOrderByCode: (code?: string | null) => OrderRequest;
  createRequest: (input: CreateRequestInput) => OrderRequest;
  cancelRequest: (orderCode: string) => void;
  approveChefForRequest: (orderCode: string, chefName: string) => void;
  takeRequestAsChef: (orderCode: string, chefName?: string) => void;
  confirmChefOrder: (orderCode: string, eta: string, chefName?: string) => void;
  updateOrderStatus: (orderCode: string, status: OrderStatus) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseDormRoom(deliverTo: string): { dorm: string; room: string } {
  const parts = deliverTo.split("·").map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { dorm: parts[0], room: parts.slice(1).join(" · ") };
  }
  const trimmed = deliverTo.trim() || "Asrama Melati · B105";
  return { dorm: "Dorm PIB", room: trimmed };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [roleMode, setRoleModeState] = useState<RoleMode>("pemesan");
  const [isSignedIn, setIsSignedIn] = useState<boolean>(true);
  const [chefReady, setChefReady] = useState<boolean>(true);
  const [pemesanRoom, setPemesanRoom] = useState<string>("Asrama Melati · B105");
  const [chefRoom, setChefRoom] = useState<string>("Asrama Melati · B204");
  const [requests, setRequests] = useState<OrderRequest[]>(INITIAL_REQUESTS);
  const [selectedOrderCode, setSelectedOrderCode] = useState<string>("#MM-208");
  const [nextOrderNum, setNextOrderNum] = useState<number>(214);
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

  const getOrderByCode = (code?: string | null): OrderRequest => {
    const target = code || selectedOrderCode;
    return (
      requests.find((r) => r.orderCode === target) ||
      requests.find((r) => r.orderCode === selectedOrderCode) ||
      requests[0]
    );
  };

  const createRequest = (input: CreateRequestInput): OrderRequest => {
    const code = `#MM-${nextOrderNum}`;
    setNextOrderNum((n) => n + 1);

    const { dorm, room } = parseDormRoom(input.deliverTo);
    const isMenu = input.bahanSource === "menu";
    const tags: Array<"urgent" | "belanja" | "tersedia"> = [];
    if (input.isUrgent) tags.push("urgent");
    tags.push(isMenu ? "belanja" : "tersedia");

    const newOrder: OrderRequest = {
      orderCode: code,
      title: input.title,
      category: input.category,
      icon: input.icon,
      iconWrap: isMenu ? "bg-primary-container text-primary" : "bg-sage-soft text-secondary",
      timeLabel: input.timeLabel,
      timeClass: input.isUrgent ? "text-secondary" : "text-on-surface-variant tabular-nums",
      dorm,
      room,
      deliverTo: input.deliverTo,
      requestKind: input.requestKind,
      selectedChef: input.requestKind === "chef" ? input.selectedChef : undefined,
      approvedChef: undefined,
      bahanMode: isMenu ? "Menu chef" : "Bahan disediakan",
      bahanDetail: input.bahanDetail,
      notes: input.notes || "Tidak ada catatan tambahan.",
      menuSubtotal: input.menuSubtotal,
      menuCount: input.menuCount,
      wage: input.wage,
      taxFee: input.taxFee,
      total: input.total,
      customerName: "Salsa",
      customerInitials: "SA",
      customerWa: "6281234567810",
      status: input.requestKind === "publik" ? "open" : "waiting_chef",
      tags,
      applicantsCount: input.requestKind === "publik" ? 3 : 1,
      createdAt: "Baru saja",
    };

    setRequests((prev) => [newOrder, ...prev]);
    setSelectedOrderCode(code);
    return newOrder;
  };

  const cancelRequest = (orderCode: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.orderCode === orderCode ? { ...r, status: "cancelled" } : r))
    );
  };

  const approveChefForRequest = (orderCode: string, chefName: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.orderCode === orderCode
          ? {
              ...r,
              approvedChef: chefName,
              selectedChef: chefName,
              status: "cooking",
              eta: "20 menit",
            }
          : r
      )
    );
  };

  const takeRequestAsChef = (orderCode: string, chefName = "Daniel") => {
    setRequests((prev) =>
      prev.map((r) =>
        r.orderCode === orderCode
          ? {
              ...r,
              approvedChef: chefName,
              selectedChef: chefName,
              status: "cooking",
              eta: "20 menit",
            }
          : r
      )
    );
  };

  const confirmChefOrder = (orderCode: string, eta: string, chefName = "Daniel") => {
    setRequests((prev) =>
      prev.map((r) =>
        r.orderCode === orderCode
          ? {
              ...r,
              approvedChef: chefName,
              selectedChef: chefName,
              status: "cooking",
              eta,
            }
          : r
      )
    );
  };

  const updateOrderStatus = (orderCode: string, status: OrderStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.orderCode === orderCode ? { ...r, status } : r))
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
        requests,
        selectedOrderCode,
        setSelectedOrderCode,
        getOrderByCode,
        createRequest,
        cancelRequest,
        approveChefForRequest,
        takeRequestAsChef,
        confirmChefOrder,
        updateOrderStatus,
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
