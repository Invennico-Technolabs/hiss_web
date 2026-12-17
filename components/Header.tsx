"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import PillButton from "@/components/PillButton";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  {
    label: "Products",
    href: "/#products",
    hasDropdown: true,
  },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact-us" },
];

const PRODUCT_ITEMS = [
  {
    label: "INTELLIGENT PLANNING",
    description: "Resources & Shift planning for safety critical operations.",
    icon: "/images/intelligent-planning-icon.svg",
    href: "/solutions/intelligent-planning",
  },
  {
    label: "ASSET INTELLIGENCE",
    description: "Connect assets, maintainance and operational informations.",
    icon: "/images/asset-intelligence-icon.png",
    href: "/solutions/asset-intelligence",
  },
  {
    label: "BESPOKE SOLUTIONS",
    description: "Software design around your business.",
    icon: "/images/bespoke-solutions-icon.svg",
    href: "/solutions/bespoke-solutions",
  },
];

export default function Header({
  variant = "dark",
  activeItem,
  stickyOnScroll = true,
}: {
  variant?: "dark" | "light";
  activeItem?: string;
  stickyOnScroll?: boolean;
}) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!stickyOnScroll) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stickyOnScroll]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isLight = variant === "light" || scrolled;
  const textBase = isLight ? "text-[#061426]" : "text-white";

  return (
    <>
      {(scrolled || mobileOpen) && (
        <div
          aria-hidden="true"
          className={
            variant === "light"
              ? "h-[72px] sm:h-[92px]"
              : "h-[72px] sm:h-[84px]"
          }
        />
      )}
      <header
      className={`w-full z-50 transition-colors duration-200 ${
        scrolled
          ? "fixed inset-x-0 top-0 bg-white/95 shadow-sm backdrop-blur-md"
          : mobileOpen
          ? "fixed inset-x-0 top-0 bg-[#0b1320]/95 shadow-sm backdrop-blur-md"
          : "relative"
      }`}
    >
      <div
        className={`mx-auto flex h-[72px] w-full max-w-[1920px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12 xl:px-20 ${
          isLight ? "sm:h-[92px]" : "sm:h-[84px]"
        }`}
      >
        <Link href="/" className="shrink-0 focus:outline-none">
          <Image
            src={isLight ? "/images/footer-logo.png" : "/images/logo.png"}
            alt="HISS"
            width={318}
            height={52}
            priority
            className="h-auto w-[170px] object-contain sm:w-[220px] lg:w-[240px] xl:h-[52px] xl:w-[318px]"
          />
        </Link>

        <div className="hidden min-h-[47px] items-center gap-5 lg:flex xl:gap-10 2xl:gap-12">
          <nav
            className="relative flex items-center gap-5 xl:gap-9 2xl:gap-11"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.label;
              const linkColor = isActive
                ? "text-[#008FDB]"
                : `${textBase} ${isLight ? "hover:text-[#008FDB]" : "hover:text-white/80"}`;

              return item.hasDropdown ? (
                <div
                  key={item.label}
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setProductsOpen((prev) => !prev)}
                    aria-expanded={productsOpen}
                    className={`inline-flex cursor-pointer items-center gap-1.5 text-[16px] font-[550] leading-none tracking-[0.01em] transition-colors ${linkColor}`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        productsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {productsOpen && (
                    <div className="absolute left-0 top-full pt-4">
                      <div className="h-[318px] w-[560px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[24px] border border-[#E5E7EB]/80 bg-white p-[6px] shadow-2xl">
                        <div className="flex h-full flex-col">
                          {PRODUCT_ITEMS.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setProductsOpen(false)}
                              className="group flex flex-1 items-center gap-4 rounded-[18px] px-5 transition-colors hover:bg-[#F5F6F7]"
                            >
                              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[#F5F6F7] transition-colors group-hover:bg-transparent">
                                <Image
                                  src={sub.icon}
                                  alt=""
                                  width={36}
                                  height={36}
                                  className="h-9 w-9 object-contain"
                                />
                              </span>
                              <span className="flex flex-col gap-1">
                                <span className="text-[18px] font-[550] uppercase leading-[28px] tracking-[0.02em] text-[#061426]">
                                  {sub.label}
                                </span>
                                <span className="text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                                  {sub.description}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[16px] font-[550] leading-none tracking-[0.01em] transition-colors ${linkColor}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <PillButton
            href="/contact-us"
            label="Discuss a project"
            className={`h-[46px] min-w-[202px] justify-between gap-3 rounded-full pl-5 pr-[5px] text-[16px] font-[550] leading-none tracking-[0.01em] transition-colors ${
              isLight ? "bg-[#061426] text-white" : "bg-white text-[#111827]"
            }`}
            circleClassName="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#29B6F6] text-[#0B1220]"
            iconClassName="h-4 w-4 stroke-[2]"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${
            isLight
              ? "text-[#061426] hover:bg-black/5"
              : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b1320]/95 px-6 py-5 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.label;
              const activeColor = isActive ? "text-[#008FDB]" : "text-white/90 hover:text-white";
              
              return item.hasDropdown ? (
                <div key={item.label} className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((prev) => !prev)}
                    aria-expanded={mobileProductsOpen}
                    className={`flex items-center justify-between py-1.5 text-left text-sm ${activeColor}`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-white/60 transition-transform duration-150 ${
                        mobileProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileProductsOpen && (
                    <div className="flex flex-col gap-2 pl-3">
                      {PRODUCT_ITEMS.map((sub) => {
                        const isSubActive = activeItem === sub.label;
                        const subActiveColor = isSubActive ? "text-[#008FDB]" : "text-white/80 hover:text-white";
                        
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => {
                              setMobileProductsOpen(false);
                              setMobileOpen(false);
                            }}
                            className={`py-1 text-xs font-medium tracking-wide ${subActiveColor}`}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-1.5 text-sm ${activeColor}`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-end border-t border-white/10 pt-4">
            <PillButton
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              label="Discuss a project"
              className="h-10 gap-2.5 rounded-full bg-white pl-4 pr-1.5 text-sm font-medium text-[#111827]"
              circleClassName="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#22B8EE] text-[#0B1220]"
              iconClassName="h-3.5 w-3.5 stroke-[2]"
            />
          </div>
        </div>
      )}
      </header>
    </>
  );
}
