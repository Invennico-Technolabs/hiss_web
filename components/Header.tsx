"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const PRODUCT_ITEMS = [
  { label: "Human Performance Engine", href: "/solutions/intelligent-planning" },
  { label: "Asset Intelligence", href: "/solutions/asset-intelligence" },
  { label: "Bespoke Solutions", href: "/solutions/bespoke-solutions" },
];

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Technology", href: "/technology" },
  { label: "Insights", href: "/insights" },
];

interface HeaderProps {
  activeItem?: string;
  /** @deprecated header is always light now; kept for pages not yet migrated to v2 */
  variant?: "dark" | "light";
  /** @deprecated header is always sticky now; kept for pages not yet migrated to v2 */
  stickyOnScroll?: boolean;
}

export default function Header({ activeItem }: HeaderProps) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hiss-line bg-white">
      <div className="mx-auto flex min-h-[86px] w-full max-w-[1240px] items-center justify-between gap-6 px-[5%]">
        <Link href="/" className="inline-flex shrink-0 items-center" aria-label="HISS home">
          <Image
            src="/images/v2/hiss-logo.svg"
            alt="HISS"
            width={178}
            height={28}
            priority
            style={{ width: "178px", height: "auto" }}
          />
        </Link>

        <nav className="hidden items-center gap-7 text-[14px] font-semibold lg:flex" aria-label="Main navigation">
          <Link
            href="/about"
            className={`transition-colors hover:text-hiss-blue ${
              activeItem === "About" ? "text-hiss-blue" : "text-hiss-ink"
            }`}
          >
            About
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <span
              className={`inline-flex items-center gap-1 transition-colors ${
                activeItem === "Products" ? "text-hiss-blue" : "text-hiss-ink"
              }`}
            >
              <Link href="/products" className="hover:text-hiss-blue">
                Our Products
              </Link>
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-label="Toggle products menu"
                className="cursor-pointer hover:text-hiss-blue"
              >
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
              </button>
            </span>

            {productsOpen && (
              <div className="absolute left-[-15px] top-full min-w-[245px] bg-white p-3 shadow-[0_10px_30px_rgba(7,16,31,0.12)]">
                {PRODUCT_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setProductsOpen(false)}
                    className="block px-2.5 py-2.5 text-hiss-ink hover:text-hiss-blue"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_ITEMS.slice(1).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`transition-colors hover:text-hiss-blue ${
                activeItem === item.label ? "text-hiss-blue" : "text-hiss-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2.5 bg-hiss-blue px-[22px] py-[13px] font-semibold text-white transition-colors hover:bg-[#0e4b7c]"
          >
            Contact us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center text-hiss-ink lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-hiss-line bg-white px-[5%] py-5 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-[15px] font-semibold text-hiss-ink"
            >
              About
            </Link>

            <button
              type="button"
              onClick={() => setMobileProductsOpen((prev) => !prev)}
              aria-expanded={mobileProductsOpen}
              className="flex items-center justify-between py-2.5 text-left text-[15px] font-semibold text-hiss-ink"
            >
              <span>Our Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobileProductsOpen && (
              <div className="flex flex-col gap-1 pl-4 pb-2">
                {PRODUCT_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[14px] text-hiss-muted"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {NAV_ITEMS.slice(1).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-[15px] font-semibold text-hiss-ink"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-fit items-center gap-2.5 bg-hiss-blue px-[22px] py-[13px] font-semibold text-white"
            >
              Contact us
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
