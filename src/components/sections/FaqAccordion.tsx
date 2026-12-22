"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/content";

const CATEGORIES: { id: "all" | "process" | "design" | "shipping"; label: string }[] = [
  { id: "all", label: "All Questions" },
  { id: "process", label: "Consultation & Process" },
  { id: "design", label: "3D Design & Sizing" },
  { id: "shipping", label: "Shipping & Setup" },
];

export function FaqAccordion() {
  const [cat, setCat] = useState<"all" | "process" | "design" | "shipping">("all");
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id || "");

  const items = cat === "all" ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === cat);

  return (
    <div>
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCat(c.id)}
              className={`min-h-[40px] rounded-md border px-4 text-xs sm:text-sm font-medium uppercase tracking-[0.06em] cursor-pointer transition-colors ${
                active
                  ? "border-[#1a1714] bg-[#1a1714] text-white"
                  : "border-[#e0d6c2] bg-white text-[#1a1714] hover:border-[#8f6505]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#e8dcc2] rounded-lg border border-[#e8dcc2] bg-white">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="px-5 py-4">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId((prev) => (prev === item.id ? "" : item.id))}
                  className="flex w-full items-center justify-between gap-4 text-left text-base sm:text-lg font-medium text-[#1a1714] cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8f6505] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              {isOpen && (
                <p
                  id={`faq-panel-${item.id}`}
                  className="mt-3 text-sm sm:text-base leading-relaxed text-[#4a443c]"
                >
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
