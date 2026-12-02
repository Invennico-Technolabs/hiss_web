"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "/under-construction?page=About" },
  {
    label: "Products",
    href: "/under-construction?page=Products",
    hasDropdown: true,
  },
  { label: "Services", href: "/under-construction?page=Services" },
  { label: "Case Studies", href: "/under-construction?page=Case+Studies" },
  { label: "Contact", href: "/under-construction?page=Contact" },
];

const PRODUCT_ITEMS = [
  { label: "All Products", href: "/under-construction?page=All+Products" },
  { label: "Solutions", href: "/under-construction?page=Solutions" },
  { label: "Integrations", href: "/under-construction?page=Integrations" },
];

export default function Header() {
  const [lang, setLang] = useState<"EN" | "AR">("EN");
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full relative z-50">
      <div className="mx-auto flex h-[72px] w-full max-w-[1920px] items-center justify-between gap-4 px-4 sm:h-[84px] sm:px-8 lg:px-12 xl:px-20">
        <Link href="/" className="shrink-0 focus:outline-none">
          <Image
            src="/images/logo.png"
            alt="HISS"
            width={318}
            height={52}
            priority
            className="h-auto w-[170px] object-contain sm:w-[220px] lg:w-[240px] xl:h-[52px] xl:w-[318px]"
          />
        </Link>

        <div className="hidden min-h-[47px] items-center gap-5 lg:flex xl:gap-10 2xl:gap-12">
          <nav
            className="flex items-center gap-5 xl:gap-9 2xl:gap-11"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[16px] font-[550] leading-none tracking-[0.01em] text-white transition-colors hover:text-white/80"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        productsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {productsOpen && (
                    <div className="absolute left-0 top-full pt-3">
                      <div className="min-w-[180px] rounded-xl border border-white/10 bg-[#0d1726]/95 p-1.5 shadow-xl backdrop-blur-md">
                        {PRODUCT_ITEMS.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setProductsOpen(false)}
                            className="block rounded-lg px-3 py-2 text-[15px] font-[550] leading-none tracking-[0.01em] text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[16px] font-[550] leading-none tracking-[0.01em] text-white transition-colors hover:text-white/80"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div
            className="flex items-center gap-3.5 text-[16px] font-[550] leading-none tracking-[0.01em]"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("EN")}
              className={`transition-colors ${
                lang === "EN" ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              EN
            </button>
            <span className="h-4 w-px bg-white/40" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang("AR")}
              className={`transition-colors ${
                lang === "AR" ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              عربي
            </button>
          </div>

          <Link
            href="/under-construction?page=Discuss+a+Project"
            className="inline-flex h-[46px] min-w-[202px] items-center justify-between gap-3 rounded-full bg-white pl-5 pr-[5px] text-[16px] font-[550] leading-none tracking-[0.01em] text-[#111827] transition-transform hover:scale-[1.02]"
          >
            <span>Discuss a project</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#29B6F6] text-[#0B1220]">
              <ArrowUpRight className="h-4 w-4 stroke-[2]" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b1320]/95 px-6 py-5 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-1.5 text-sm text-white/90 hover:text-white"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="h-4 w-4 text-white/60" />}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => setLang("EN")}
                className={lang === "EN" ? "font-medium text-white" : "text-white/60"}
              >
                EN
              </button>
              <span className="h-3.5 w-px bg-white/40" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLang("AR")}
                className={lang === "AR" ? "font-medium text-white" : "text-white/60"}
              >
                عربي
              </button>
            </div>

            <Link
              href="/under-construction?page=Discuss+a+Project"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 text-sm font-medium text-[#111827]"
            >
              <span>Discuss a project</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#22B8EE] text-[#0B1220]">
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
