import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page content"
      className="mx-auto max-w-[1200px] px-5 pt-28 pb-20"
    >
      <div className="h-[44vh] w-full animate-pulse rounded-xl bg-[#f1e9d8]" />
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="h-64 animate-pulse rounded-xl border border-[#e8dcc2] bg-[#fffbf0]"
          />
        ))}
      </div>
    </div>
  );
}
