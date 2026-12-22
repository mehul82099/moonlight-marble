import React from "react";
import type { Metadata } from "next";
import { HomePageClient } from "@/components/sections/HomePageClient";
import { brandConfig } from "@/data/brand";

export const metadata: Metadata = {
  title: `${brandConfig.name} | Luxury Marble Temples & Custom 3D Sanctuary Design`,
  description:
    "Explore luxury marble temples, dedicated pooja room layouts, and custom 3D sanctuary design consultations from Moonlight Star Marble Hub.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
