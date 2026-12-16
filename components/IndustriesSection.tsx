"use client";

import { useState } from "react";
import Image from "next/image";

const INDUSTRIES = [
  {
    id: "rail",
    label: "Rail & Transportation",
    image: "/images/industries/rail.webp",
    alt: "Rail and transportation operations",
  },
  {
    id: "infrastructure",
    label: "Infrastructure & Construction",
    image: "/images/industries/infrasatructure.webp",
    alt: "Infrastructure and construction operations",
  },
  {
    id: "energy",
    label: "Energy & Utilities",
    image: "/images/industries/energy.webp",
    alt: "Energy and utilities operations",
  },
  {
    id: "industrial",
    label: "Industrial Operations",
    image: "/images/industries/industrial.webp",
    alt: "Industrial operations",
  },
  {
    id: "aviation",
    label: "Aviation & Logistics",
    image: "/images/industries/aviation.webp",
    alt: "Aviation and logistics operations",
  },
  {
    id: "other",
    label: "Other Safety-Critical Environments",
    image: "/images/industries/other.webp",
    alt: "Safety-critical operations",
  },
];

export default function IndustriesSection() {
  const [activeId, setActiveId] = useState<string>("rail");
  const activeIndustry =
    INDUSTRIES.find((item) => item.id === activeId) ?? INDUSTRIES[0];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:min-h-[818px] lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            Industries
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
          Designed for{" "}
          <span className="text-[#008FDB]">Safety-Critical</span> and{" "}
          <span className="text-[#008FDB]">Shift-Based</span> Operations.
        </h2>

        <p className="mt-3 max-w-[920px] text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
          Our approach to intelligent resource planning is designed for
          organisations where workforce decisions, task demands and human
          performance directly influence operational delivery.
        </p>

        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-stretch">
          <div className="relative min-h-[340px] w-full flex-1 overflow-hidden rounded-[20px] bg-[#0B1220] sm:min-h-[440px] lg:h-[540px]">
            <Image
              src={activeIndustry.image}
              alt={activeIndustry.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover object-center"
            />
          </div>

          <div
            className="flex w-full flex-col justify-between gap-2.5 lg:h-[540px] lg:w-[440px] lg:shrink-0"
            role="tablist"
            aria-label="Industries"
          >
            {INDUSTRIES.map((industry) => {
              const isActive = industry.id === activeId;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(industry.id)}
                  className={`flex min-h-[64px] flex-1 items-center rounded-[12px] px-6 text-left text-[16px] font-medium leading-[24px] tracking-[0.01em] cursor-pointer transition-colors sm:text-[18px] ${
                    isActive
                      ? "bg-[#008FDB] text-white"
                      : "bg-[#F5F6F7] text-[#656C75] hover:bg-[#EAECEF] hover:text-[#061426]"
                  }`}
                >
                  {industry.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
