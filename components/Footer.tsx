"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronUp, Mail, MapPin } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "Who We Are", href: "/under-construction" },
      { label: "Why HISS", href: "/under-construction" },
      { label: "New & Resources", href: "/under-construction" },
      { label: "Contact Us", href: "/under-construction" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Asset Intelligence", href: "/under-construction" },
      { label: "Planning & ERP", href: "/under-construction" },
      { label: "Bespoke Solutions", href: "/under-construction" },
      { label: "Shift-based Operations", href: "/under-construction" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "OPAS – Asset Intelligence", href: "/under-construction" },
      { label: "Case Studies", href: "/under-construction" },
      { label: "Request a Walkthrough", href: "/under-construction" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "/under-construction",
    icon: "/images/social-icon-1.svg",
  },
  {
    label: "Instagram",
    href: "/under-construction",
    icon: "/images/social-icon-2.svg",
  },
  {
    label: "TikTok",
    href: "/under-construction",
    icon: "/images/social-tiktok.svg",
  },
  {
    label: "X",
    href: "/under-construction",
    icon: "/images/social-icon-3.svg",
  },
];

export default function Footer() {
  const [lang, setLang] = useState<"EN" | "AR">("EN");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-white px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="mx-auto flex w-full max-w-[1888px] flex-col justify-center rounded-[20px] bg-[#F1F5F8] sm:rounded-[24px] lg:min-h-[581px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between px-6 py-12 sm:px-10 sm:py-16 lg:min-h-[421px] lg:px-12 lg:py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="min-h-[36px] text-[22px] font-[450] leading-[36px] tracking-[0.01em] text-black sm:text-[24px]">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[16px] font-normal leading-[28px] tracking-[0.01em] text-[#656C75] transition-colors hover:text-[#061426] sm:text-[18px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="min-h-[36px] text-[22px] font-[450] leading-[36px] tracking-[0.01em] text-black sm:text-[24px]">
                Get in Touch
              </h3>
              <ul className="mt-5 space-y-3.5">
                <li>
                  <a
                    href="mailto:support@hiss.com"
                    className="inline-flex items-center gap-2.5 text-[16px] font-normal leading-[28px] tracking-[0.01em] text-[#656C75] transition-colors hover:text-[#061426] sm:text-[18px]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#656C75]" />
                    <span>support@hiss.com</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5 text-[16px] font-normal leading-[28px] tracking-[0.01em] text-[#656C75] sm:text-[18px]">
                  <MapPin className="mt-1.5 h-4 w-4 shrink-0 text-[#656C75]" />
                  <span>AL Dorado, Abu Dhabi, UAE 20UE14</span>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-xs transition-transform hover:scale-105"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#DCE3EA] pt-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <Link href="/" className="inline-block">
                  <Image
                    src="/images/footer-logo.png"
                    alt="HISS"
                    width={318}
                    height={52}
                    className="h-auto w-[200px] object-contain sm:w-[260px] lg:h-[52px] lg:w-[318px]"
                  />
                </Link>
                <p className="mt-4 text-[12px] font-normal text-[#656C75]">
                  © 2026 HISS • All rights reserved
                </p>
              </div>

              <div className="flex items-center gap-4 text-[13px] text-[#656C75]">
                <Link href="/under-construction" className="hover:text-[#061426]">
                  Privacy Policy
                </Link>
                <span className="h-3.5 w-px bg-[#CBD5E1]" aria-hidden="true" />
                <Link href="/under-construction" className="hover:text-[#061426]">
                  Terms &amp; Conditions
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div
                  className="flex items-center gap-3 text-[13px]"
                  aria-label="Language switcher"
                >
                  <button
                    type="button"
                    onClick={() => setLang("EN")}
                    className={
                      lang === "EN"
                        ? "font-medium text-[#061426]"
                        : "text-[#656C75] hover:text-[#061426]"
                    }
                  >
                    EN
                  </button>
                  <span className="h-3.5 w-px bg-[#CBD5E1]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setLang("AR")}
                    className={
                      lang === "AR"
                        ? "font-medium text-[#061426]"
                        : "text-[#656C75] hover:text-[#061426]"
                    }
                  >
                    عربي
                  </button>
                </div>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-2.5 text-[13px] font-normal text-[#656C75] transition-colors hover:text-[#061426]"
                >
                  <span>Back to Top</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#061426] shadow-xs">
                    <ChevronUp className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
