"use client";

import { useState } from "react";
import Image from "next/image";

export interface CycleDetailCard {
  number: string;
  title: string;
  lead: string;
  subtext?: string;
}

interface AssetIntelligenceCycleSectionProps {
  customCards?: CycleDetailCard[];
}

interface CycleStep {
  number: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  labelPos: string;
  lead: string;
  subtext?: string;
}

const CYCLE_STEPS: CycleStep[] = [
  {
    number: "01",
    title: "Monitor",
    icon: "/images/asset-intelligence-cycle/monitor.svg",
    x: 380,
    y: 90,
    labelPos: "bottom-full mb-1 md:mb-3 left-1/2 -translate-x-1/2 text-center",
    lead: "Bring together relevant information from assets, equipment, operational activities and existing systems.",
    subtext: "Develop a connected view of condition and performance.",
  },
  {
    number: "02",
    title: "Analyse",
    icon: "/images/asset-intelligence-cycle/understand.svg",
    x: 617.8,
    y: 262.7,
    labelPos: "left-full ml-1 md:ml-4 top-1/2 -translate-y-1/2 text-left",
    lead: "Review performance information to identify trends, changes and areas requiring attention.",
    subtext: "Understand how assets perform over time.",
  },
  {
    number: "03",
    title: "Understand",
    icon: "/images/asset-intelligence-cycle/improve.svg",
    x: 526.9,
    y: 542.3,
    labelPos: "top-full mt-1 md:mt-3 left-1/2 -translate-x-1/2 text-center",
    lead: "Combine multiple data sources to provide context and investigate relationships between condition, maintenance and operational performance.",
    subtext: "Move beyond isolated measurements.",
  },
  {
    number: "04",
    title: "Recommend",
    icon: "/images/asset-intelligence-cycle/recommend.svg",
    x: 233.1,
    y: 542.3,
    labelPos: "top-full mt-1 md:mt-3 left-1/2 -translate-x-1/2 text-center",
    lead: "Translate meaningful insights into practical, evidence-based recommendations supporting maintenance strategies, operational improvements and resource prioritisation.",
  },
  {
    number: "05",
    title: "Improve",
    icon: "/images/asset-intelligence-cycle/analyse.svg",
    x: 142.2,
    y: 262.7,
    labelPos: "right-full mr-1 md:mr-4 top-1/2 -translate-y-1/2 text-right",
    lead: "Support individuals, teams and organisational leaders in applying intelligence, reviewing outcomes and improving future decisions.",
  },
];

const CYCLE_ARCS = [
  "M 436.2 96.4 A 250 250 0 0 1 594.3 211.2",
  "M 629.0 318.2 A 250 250 0 0 1 568.7 504.0",
  "M 477.7 570.1 A 250 250 0 0 1 282.3 570.1",
  "M 191.3 504.0 A 250 250 0 0 1 131.0 318.2",
  "M 165.7 211.2 A 250 250 0 0 1 323.8 96.4",
];

export default function AssetIntelligenceCycleSection({
  customCards,
}: AssetIntelligenceCycleSectionProps = {}) {
  const [selectedNumber, setSelectedNumber] = useState<string>("01");

  const handleCardScroll = (number: string) => {
    setSelectedNumber(number);
    const cardElement = document.getElementById(`card-${number}`);
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[8px] w-[8px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[6px] top-1/2 h-px w-[28px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            The Platform
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[60px]">
          Intelligence That <span className="text-[#008FDB]">Leads</span>{" "}
          Somewhere
        </h2>

        <div className="mt-4 max-w-[1100px] space-y-1 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
          <p>
            Information is only valuable when it helps people make better
            decisions.
          </p>
          <p>
            HISS Asset Intelligence is designed to connect operational
            information with meaningful outcomes, supporting continual
            improvement across individual activities, teams and the wider
            organisation.
          </p>
        </div>

        {/* Symmetric pentagon cycle - responsive */}
        <div className="relative mx-auto mt-8 sm:mt-14 min-w-[300px] max-w-full overflow-hidden md:overflow-visible" style={{ width: '100%', maxWidth: '760px', aspectRatio: '760/680' }}>
          <svg
            viewBox="0 0 760 680"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="cycle-arrow"
                viewBox="0 0 12 12"
                refX="8"
                refY="6"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path
                  d="M2.5 2L9 6L2.5 10"
                  stroke="#008FDB"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </marker>
            </defs>

            {/* Outer dotted ring */}
            <circle
              cx="380"
              cy="340"
              r="182"
              stroke="#93C5FD"
              strokeWidth="1.5"
              strokeDasharray="3 8"
            />

            {/* Center soft circle */}
            <circle
              cx="380"
              cy="340"
              r="156"
              fill="#F6F9FC"
              stroke="#DCE6F0"
              strokeWidth="1"
            />

            {CYCLE_ARCS.map((d, idx) => (
              <path
                key={idx}
                d={d}
                stroke="#008FDB"
                strokeWidth="1"
                markerEnd="url(#cycle-arrow)"
              />
            ))}
          </svg>

          {/* Center label */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-[clamp(10px,1.5vw,24px)] font-semibold uppercase leading-[clamp(14px,2vw,30px)] tracking-[0.06em] text-[#008FDB] sm:block hidden">
              Asset
              <br />
              Intelligence
            </p>
            <p className="text-[14px] font-semibold uppercase leading-[20px] tracking-[0.06em] text-[#008FDB] sm:hidden">
              AI
            </p>
          </div>

          {/* 5 Step Nodes positioned on exact R=250 circle */}
          {CYCLE_STEPS.map((step) => {
            const isActive = step.number === selectedNumber;
            const xPercent = (step.x / 760) * 100;
            const yPercent = (step.y / 680) * 100;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => handleCardScroll(step.number)}
                aria-pressed={isActive}
                style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
              >
                <div
                  className={`relative flex h-[clamp(40px,7vw,86px)] w-[clamp(40px,7vw,86px)] items-center justify-center rounded-full border bg-white transition-all duration-200 ${
                    isActive
                      ? "scale-105 border-[#008FDB] shadow-[0_8px_20px_rgba(0,143,219,0.22)] ring-2 ring-[#008FDB]/25 md:shadow-[0_14px_32px_rgba(0,143,219,0.22)]"
                      : "border-[#E5E7EB]/80 shadow-[0_6px_20px_rgba(6,20,38,0.08)] group-hover:scale-105 group-hover:border-[#008FDB]/50 md:shadow-[0_12px_30px_rgba(6,20,38,0.08)]"
                  }`}
                >
                  <span className="flex h-[clamp(32px,5.5vw,68px)] w-[clamp(32px,5.5vw,68px)] items-center justify-center rounded-full bg-[#F8FAFC]">
                    <Image
                      src={step.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="h-[clamp(14px,2.5vw,32px)] w-[clamp(14px,2.5vw,32px)] object-contain"
                    />
                  </span>

                  <div className={`absolute whitespace-nowrap ${step.labelPos} hidden sm:block`}>
                    <p className="text-[clamp(8px,1.2vw,12px)] font-semibold leading-none text-[#008FDB]">
                      {step.number}
                    </p>
                    <p
                      className={`mt-0 md:mt-1.5 text-[clamp(9px,1.5vw,20px)] font-medium leading-none transition-colors ${
                        isActive ? "text-[#008FDB]" : "text-[#061426]"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Card(s) */}
        {customCards && customCards.length > 0 ? (
          <div className="mx-auto mt-10 flex max-w-[1040px] flex-col gap-4">
            {customCards.map((card) => (
              <div
                key={card.number}
                id={`card-${card.number}`}
                className={`rounded-[16px] px-7 py-7 sm:px-10 sm:py-8 transition-colors ${
                  card.number === selectedNumber
                    ? "ring-2 ring-[#008FDB]/25"
                    : ""
                } bg-[#F7F8FA]`}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
                  <div className="shrink-0 sm:w-[220px]">
                    <p className="text-[26px] font-normal leading-none text-[#9CA3AF] sm:text-[28px]">
                      {card.number}
                    </p>
                    <p className="mt-2.5 text-[18px] font-medium leading-[24px] text-[#008FDB]">
                      {card.title}
                    </p>
                  </div>

                  <div className="flex-1">
                    <p className="text-[16px] font-normal leading-[26px] text-[#061426] sm:text-[18px] sm:leading-[28px]">
                      {card.lead}
                    </p>
                    {card.subtext && (
                      <p className="mt-2.5 text-[14px] font-normal leading-[22px] text-[#656C75]">
                        {card.subtext}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 flex max-w-[1040px] flex-col gap-4">
            {CYCLE_STEPS.map((step) => (
              <div
                key={step.number}
                id={`card-${step.number}`}
                className={`rounded-[16px] px-7 py-7 sm:px-10 sm:py-8 transition-colors ${
                  step.number === selectedNumber
                    ? "ring-2 ring-[#008FDB]/25"
                    : ""
                } bg-[#F7F8FA]`}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-10">
                  <div className="shrink-0 sm:w-[200px]">
                    <p className="text-[26px] font-normal leading-none text-[#9CA3AF] sm:text-[28px]">
                      {step.number}
                    </p>
                    <p className="mt-2.5 text-[18px] font-medium leading-[24px] text-[#008FDB]">
                      {step.title}
                    </p>
                  </div>

                  <div className="flex-1">
                    <p className="text-[16px] font-normal leading-[26px] text-[#061426] sm:text-[18px] sm:leading-[28px]">
                      {step.lead}
                    </p>
                    {step.subtext && (
                      <p className="mt-2.5 text-[14px] font-normal leading-[22px] text-[#656C75]">
                        {step.subtext}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
