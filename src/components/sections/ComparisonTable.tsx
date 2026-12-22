import React from "react";

const COMPARISON_ROWS = [
  {
    aspect: "Room Fit & Proportions",
    custom: "Drafted to your measured wall width, depth, and ceiling height",
    standard: "Fixed off-the-shelf dimensions requiring compromise",
  },
  {
    aspect: "Visual Approval",
    custom: "Custom 3D concept preview reviewed before stone work starts",
    standard: "Static catalog photos with no spatial preview",
  },
  {
    aspect: "Idol & Storage Layout",
    custom: "Deity platforms, diya trays, and drawers planned to your rituals",
    standard: "Generic shelf spacing and standard drawer depth",
  },
  {
    aspect: "Progress Updates",
    custom: "Shared visual checkpoints prior to modular packing",
    standard: "Minimal visibility until delivery arrival",
  },
];

/**
 * Matches reference `.aYHMiq_section` comparison matrix cleanly in ivory + warm gold borders.
 */
export function ComparisonTable() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="bg-[#fffbf0] py-16 px-4 lg:px-8"
    >
      <div className="mx-auto max-w-[1140px]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8f6505]">
          Why Custom 3D Architecture
        </p>
        <h2
          id="comparison-heading"
          className="mm-heading-balance mt-2 text-2xl md:text-4xl font-semibold text-[#181818]"
        >
          Custom Sanctuary Planning vs. Generic Ready Units
        </h2>

        <div className="mt-8 overflow-x-auto rounded-[10px] border border-[#e0d6c2] bg-white">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f0e8d5] text-xs font-semibold uppercase tracking-[0.12em]">
                <th className="w-[28%] border-r border-[#e0d6c2] px-5 py-4 text-[#8f6505]">
                  Planning Aspect
                </th>
                <th className="w-[38%] border-r border-[#e0d6c2] px-5 py-4 text-[#181818]">
                  Moonlight Star Custom Flow
                </th>
                <th className="w-[34%] px-5 py-4 text-[#666057]">
                  Standard Pre-Built Units
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e0d6c2] text-sm sm:text-base">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect} className="hover:bg-[#faf6ed]">
                  <td className="border-r border-[#e0d6c2] px-5 py-4 font-medium text-[#5d5d5d]">
                    {row.aspect}
                  </td>
                  <td className="border-r border-[#e0d6c2] px-5 py-4 font-semibold text-[#181818]">
                    {row.custom}
                  </td>
                  <td className="px-5 py-4 text-[#666057]">{row.standard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
