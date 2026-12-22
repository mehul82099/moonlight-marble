"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { HEADER_NAV, type NavItem } from "@/data/navigation";
import { brandConfig } from "@/data/brand";

export function SiteHeader() {
  const pathname = usePathname();
  const isHeroRoute =
    pathname === "/" ||
    pathname === "/marble-temples" ||
    pathname === "/pooja-rooms" ||
    pathname === "/international" ||
    pathname === "/custom-sanctuaries";

  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const solidHeader = !isHeroRoute || scrolled || hovered || openMenu !== null;

  const activeDropdownItem: NavItem | undefined = HEADER_NAV.find(
    (item) => item.label === openMenu && item.children?.length,
  );

  return (
    <header
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setOpenMenu(null);
      }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-[background-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        solidHeader
          ? "bg-white text-[#1a1714] shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
          : "bg-gradient-to-b from-black/75 via-black/40 to-transparent text-white"
      }`}
    >
      {/* Preview notice: lives inside the fixed header so the header cannot cover it. */}
      <div className="w-full bg-[#1a1714] px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#f2d675]">
        Preview build prepared for {brandConfig.name} · unofficial, not affiliated
      </div>
      <div className="mx-auto max-w-[1380px] px-4 lg:px-8">
        {/* Mobile Bar (<1024px) */}
        <div className="flex h-16 items-center justify-between lg:hidden">
          <Link
            href="/contact"
            className={`inline-flex min-h-[38px] items-center rounded px-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
              solidHeader
                ? "bg-[#8f6505] text-white hover:bg-[#755204]"
                : "border border-white/70 bg-black/30 text-white hover:bg-white hover:text-[#1a1714]"
            }`}
          >
            Enquire
          </Link>

          <Link
            href="/"
            aria-label={`${brandConfig.name} Home`}
            className="flex items-center gap-2"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={brandConfig.logoPath}
              alt={`${brandConfig.name} monogram`}
              width={42}
              height={42}
              className="h-10 w-10 rounded-lg object-contain"
            />
          </Link>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors ${
              solidHeader
                ? "text-[#1a1714] hover:bg-[#fffbf0]"
                : "text-white hover:bg-white/15"
            }`}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop Header (>=1024px) matching centered logo + centered nav structure */}
        <div className="hidden lg:flex lg:flex-col lg:items-center lg:pt-3 lg:pb-2">
          <Link
            href="/"
            aria-label={`${brandConfig.name} Home`}
            className="mb-1.5 flex items-center gap-2.5 group"
          >
            <img
              src={brandConfig.logoPath}
              alt={`${brandConfig.name} monogram`}
              width={46}
              height={46}
              className="h-[46px] w-[46px] rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <span
              translate="no"
              className={`text-sm font-semibold uppercase tracking-[0.18em] transition-colors ${
                solidHeader ? "text-[#1a1714]" : "text-white"
              }`}
            >
              {brandConfig.name}
            </span>
          </Link>

          <nav aria-label="Main navigation">
            <ul className="flex items-center justify-center gap-7 xl:gap-8">
              {HEADER_NAV.map((item) => {
                const hasDropdown = Boolean(item.children?.length);
                const isOpen = openMenu === item.label;
                const isCurrent = item.href === pathname;

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (hasDropdown) setOpenMenu(item.label);
                      else setOpenMenu(null);
                    }}
                  >
                    {item.href && !hasDropdown ? (
                      <Link
                        href={item.href}
                        className={`relative inline-flex items-center gap-1 py-2 text-[0.86rem] font-medium uppercase tracking-[0.09em] transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:origin-center after:bg-gradient-to-r after:from-[#b8860b] after:to-[#d4af37] after:transition-transform after:duration-200 ${
                          isCurrent ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                        } ${solidHeader ? "text-[#1a1714] hover:text-[#8f6505]" : "text-white hover:text-[#f2d675]"}`}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenMenu((prev) => (prev === item.label ? null : item.label))
                        }
                        className={`relative inline-flex items-center gap-1 py-2 text-[0.86rem] font-medium uppercase tracking-[0.09em] cursor-pointer transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:origin-center after:bg-gradient-to-r after:from-[#b8860b] after:to-[#d4af37] after:transition-transform after:duration-200 ${
                          isOpen ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                        } ${solidHeader ? "text-[#1a1714] hover:text-[#8f6505]" : "text-white hover:text-[#f2d675]"}`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Desktop Mega-Menu Panel */}
      {activeDropdownItem && (
        <div
          className="hidden lg:block border-t border-[#b8860b]/20 border-b-2 border-b-[#b8860b] bg-white text-[#1a1714] shadow-xl"
          role="region"
          aria-label={`${activeDropdownItem.label} submenu`}
        >
          <div className="mx-auto grid max-w-[1380px] grid-cols-12 gap-8 px-8 py-7">
            <div className="col-span-3 border-r border-[#e8dcc2] pr-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6505]">
                {activeDropdownItem.label}
              </p>
              <ul className="space-y-2.5">
                {activeDropdownItem.children?.map((sub) => (
                  <li key={sub.href}>
                    <Link
                      href={sub.href}
                      onClick={() => setOpenMenu(null)}
                      className="inline-block text-[0.98rem] font-medium text-[#262626] transition-[color,transform] duration-200 hover:translate-x-1 hover:text-[#8f6505]"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-9">
              <div className="grid grid-cols-4 gap-4">
                {activeDropdownItem.visuals?.map((vis) => (
                  <Link
                    key={vis.href + vis.label}
                    href={vis.href}
                    onClick={() => setOpenMenu(null)}
                    className="group block"
                  >
                    <div className="relative h-[220px] w-full overflow-hidden rounded-lg border border-[#e8dcc2] bg-[#faf7f0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_10px_24px_rgba(184,134,11,0.2)]">
                      <img
                        src={vis.image}
                        alt={vis.alt}
                        width={400}
                        height={300}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-2.5 text-center text-sm font-medium tracking-[0.04em] text-[#1a1714] group-hover:text-[#8f6505]">
                      {vis.label}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Offcanvas Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[150] flex justify-end bg-black/65 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="flex h-full w-full max-w-sm flex-col bg-white text-[#1a1714] shadow-2xl overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e8dcc2] px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={brandConfig.logoPath}
                  alt={brandConfig.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded object-contain"
                />
                <span className="text-sm font-semibold uppercase tracking-[0.1em]">
                  {brandConfig.shortName}
                </span>
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fffbf0] text-[#1a1714] hover:bg-[#f1e9d8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-3" aria-label="Mobile navigation">
              <ul className="divide-y divide-[#e8dcc2]">
                {HEADER_NAV.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const expanded = mobileAccordion === item.label;

                  return (
                    <li key={item.label} className="py-2">
                      {hasChildren ? (
                        <div>
                          <button
                            type="button"
                            aria-expanded={expanded}
                            onClick={() =>
                              setMobileAccordion((prev) =>
                                prev === item.label ? null : item.label,
                              )
                            }
                            className="flex w-full min-h-[44px] items-center justify-between px-2 py-2 text-left text-[0.95rem] font-medium uppercase tracking-[0.06em] text-[#1a1714]"
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                expanded ? "rotate-180 text-[#8f6505]" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {expanded && (
                            <ul className="mt-1 space-y-1 pl-4 pb-2">
                              {item.children?.map((sub) => (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded px-2 py-2 text-sm font-medium text-[#4a443c] hover:bg-[#fffbf0] hover:text-[#8f6505]"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={item.href || "/"}
                          onClick={() => setMobileOpen(false)}
                          className="flex min-h-[44px] items-center px-2 py-2 text-[0.95rem] font-medium uppercase tracking-[0.06em] text-[#1a1714] hover:text-[#8f6505]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-[#e8dcc2] bg-[#fffbf0] p-4 space-y-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link
                href="/#enquire"
                onClick={() => setMobileOpen(false)}
                className="mm-btn-gold w-full"
              >
                Request Custom 3D Design
              </Link>
              <a
                href={brandConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mm-btn-outline-gold w-full"
              >
                Message on Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
