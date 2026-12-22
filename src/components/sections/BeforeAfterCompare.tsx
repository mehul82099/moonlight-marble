"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { asset } from "@/lib/asset";

/**
 * Matches reference `.WZXCWq_compare_section`:
 * Left narrative column + Right interactive `role="slider"` before/after comparison
 * with pointer drag, touch drag, and full Left/Right/Home/End keyboard controls.
 */
export function BeforeAfterCompare() {
  const [position, setPosition] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(5, Math.min(95, Math.round(rawPct)));
    setPosition(clamped);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="bg-white py-14 md:py-16"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-4 text-center lg:text-left lg:pl-6">
          <h2
            id="before-after-heading"
            className="text-2xl md:text-[1.85rem] font-semibold uppercase tracking-[0.1em] text-[#181818]"
          >
            From Measured Alcove to Finished Sanctuary
          </h2>
          <p className="mt-4 text-base leading-[1.8] text-[#4a4a4a]">
            Drag or use the keyboard slider to compare a raw interior wall alcove measurement against a completed carved marble sanctuary concept. Every design is planned around your room&apos;s exact architectural boundary.
          </p>
          <p className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-[#8f6505] tabular-nums">
            Comparison Split: {position}%
          </p>
        </div>

        <div className="lg:col-span-8">
          <div
            ref={trackRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            className="relative h-[300px] sm:h-[400px] lg:h-[500px] w-full overflow-hidden rounded-lg border border-[#e8dcc2] bg-[#1a1714] select-none touch-none"
          >
            {/* Base layer (Right / After) */}
            <img
              src={asset(asset("/media/photos/DSSad4vks-V-574.webp"))}
              alt="Finished bespoke carved marble sanctuary elevation"
              width={1200}
              height={800}
              draggable={false}
              className="block h-full w-full object-cover"
            />

            {/* Clipped Overlay (Left / Before) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            >
              <img
                src={asset(asset("/media/compare-blueprint.svg"))}
                alt=""
                width={1200}
                height={800}
                draggable={false}
                className="block h-full w-full object-cover"
              />
            </div>

            {/* Interactive Slider Handle */}
            <button
              type="button"
              role="slider"
              aria-label="Drag or use left and right arrow keys to compare alcove blueprint and finished sanctuary"
              aria-orientation="horizontal"
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={position}
              onKeyDown={onKeyDown}
              style={{ left: `${position}%` }}
              className="absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center cursor-ew-resize bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-[#f2d675]"
            >
              <span className="w-[2px] flex-1 bg-white shadow-[0_0_4px_rgba(0,0,0,0.5)]" />
              <span className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 grid-cols-2 place-items-center rounded-full border-2 border-white bg-black/35 text-white backdrop-blur-md shadow-[0_0_8px_rgba(0,0,0,0.45)]">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="w-[2px] flex-1 bg-white shadow-[0_0_4px_rgba(0,0,0,0.5)]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
