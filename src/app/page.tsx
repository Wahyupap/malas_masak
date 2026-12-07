"use client";

import React from "react";
import { useApp } from "@/components/AppContext";
import { BerandaPemesan } from "@/components/BerandaPemesan";
import { BerandaKoki } from "@/components/BerandaKoki";

export default function HomePage() {
  const { roleMode } = useApp();
  return roleMode === "koki" ? <BerandaKoki /> : <BerandaPemesan />;
}
