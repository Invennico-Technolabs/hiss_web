"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

function BespokeSolutionDiagram() {
  return (
    <svg
      viewBox="0 0 460 360"
      className="h-auto w-full max-w-[460px]"
      role="img"
      aria-label="Your Solution connected capabilities diagram"
    >
      {/* Curved dashed connectors */}
      <path
        d="M168 82 Q204 102 212 120"
        fill="none"
        stroke="#7DA6F5"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path
        d="M292 82 Q256 102 248 120"
        fill="none"
        stroke="#7DA6F5"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path
        d="M168 278 Q204 258 212 240"
        fill="none"
        stroke="#7DA6F5"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <path
        d="M292 278 Q256 258 248 240"
        fill="none"
        stroke="#7DA6F5"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />

      {/* Top-left: Bespoke Development (144.32 x 63.36) */}
      <rect x="24" y="34" width="144.32" height="63.36" rx="12" fill="#FFFFFF" />
      <text
        x="96.16"
        y="61"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Bespoke
      </text>
      <text
        x="96.16"
        y="75"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Development
      </text>

      {/* Top-right: Systems Integration (144.32 x 63.36) */}
      <rect x="291.68" y="34" width="144.32" height="63.36" rx="12" fill="#FFFFFF" />
      <text
        x="363.84"
        y="61"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Systems
      </text>
      <text
        x="363.84"
        y="75"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Integration
      </text>

      {/* Bottom-left: Digital Transformation (144.32 x 63.36) */}
      <rect x="24" y="262.64" width="144.32" height="63.36" rx="12" fill="#FFFFFF" />
      <text
        x="96.16"
        y="289.64"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Digital
      </text>
      <text
        x="96.16"
        y="303.64"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Transformation
      </text>

      {/* Bottom-right: User-Focused Design (144.32 x 63.36) */}
      <rect x="291.68" y="262.64" width="144.32" height="63.36" rx="12" fill="#FFFFFF" />
      <text
        x="363.84"
        y="289.64"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        User-Focused
      </text>
      <text
        x="363.84"
        y="303.64"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        Design
      </text>

      {/* Center: YOUR SOLUTION (158.4 x 119.68) */}
      <rect x="150.8" y="120.16" width="158.4" height="119.68" rx="16" fill="#061428" />
      {/* 3x3 grid icon with diagonal highlight */}
      <rect x="205.5" y="138" width="13" height="13" rx="2.5" fill="#35B9FF" />
      <rect x="223.5" y="138" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="241.5" y="138" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="205.5" y="156" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="223.5" y="156" width="13" height="13" rx="2.5" fill="#35B9FF" />
      <rect x="241.5" y="156" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="205.5" y="174" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="223.5" y="174" width="13" height="13" rx="2.5" fill="#163853" />
      <rect x="241.5" y="174" width="13" height="13" rx="2.5" fill="#35B9FF" />
      <text
        x="230"
        y="216"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="0.06em"
      >
        YOUR SOLUTION
      </text>
    </svg>
  );
}

function AssetIntelligenceDiagram() {
  return (
    <svg
      viewBox="0 0 460 360"
      className="h-auto w-full max-w-[460px]"
      role="img"
      aria-label="Asset Intelligence continuous improvement cycle"
    >
      {/* Dashed circular ring behind nodes */}
      <circle
        cx="230"
        cy="185"
        r="128"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="1.3"
        strokeDasharray="4 6"
      />

      {/* Center dark circle (168.96 x 168.96) */}
      <circle cx="230" cy="185" r="84.48" fill="#061428" />
      <text
        x="230"
        y="181"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14"
        fontWeight="700"
      >
        Asset
      </text>
      <text
        x="230"
        y="199"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14"
        fontWeight="700"
      >
        Intelligence
      </text>

      {/* 01 MONITOR */}
      <rect x="176" y="34" width="108" height="44" rx="10" fill="#FFFFFF" />
      <text
        x="230"
        y="52"
        textAnchor="middle"
        fill="#008FDB"
        fontSize="9"
        fontWeight="700"
      >
        01
      </text>
      <text
        x="230"
        y="67"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        MONITOR
      </text>

      {/* 02 ANALYSE */}
      <rect x="314" y="130" width="108" height="44" rx="10" fill="#FFFFFF" />
      <text
        x="368"
        y="148"
        textAnchor="middle"
        fill="#008FDB"
        fontSize="9"
        fontWeight="700"
      >
        02
      </text>
      <text
        x="368"
        y="163"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        ANALYSE
      </text>

      {/* 03 UNDERSTAND */}
      <rect x="272" y="274" width="114" height="44" rx="10" fill="#FFFFFF" />
      <text
        x="329"
        y="292"
        textAnchor="middle"
        fill="#008FDB"
        fontSize="9"
        fontWeight="700"
      >
        03
      </text>
      <text
        x="329"
        y="307"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        UNDERSTAND
      </text>

      {/* 04 RECOMMEND */}
      <rect x="74" y="274" width="114" height="44" rx="10" fill="#FFFFFF" />
      <text
        x="131"
        y="292"
        textAnchor="middle"
        fill="#008FDB"
        fontSize="9"
        fontWeight="700"
      >
        04
      </text>
      <text
        x="131"
        y="307"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        RECOMMEND
      </text>

      {/* 05 IMPROVE */}
      <rect x="38" y="130" width="108" height="44" rx="10" fill="#FFFFFF" />
      <text
        x="92"
        y="148"
        textAnchor="middle"
        fill="#008FDB"
        fontSize="9"
        fontWeight="700"
      >
        05
      </text>
      <text
        x="92"
        y="163"
        textAnchor="middle"
        fill="#061426"
        fontSize="11.44"
        fontWeight="850"
        letterSpacing="0"
      >
        IMPROVE
      </text>
    </svg>
  );
}

function HexagonNode({
  cx,
  cy,
  fill,
  stroke,
  dashed = false,
  title,
  subtitle,
  titleColor = "#111827",
  subtitleColor = "#35B9FF",
}: {
  cx: number;
  cy: number;
  fill: string;
  stroke: string;
  dashed?: boolean;
  title: string;
  subtitle?: string;
  titleColor?: string;
  subtitleColor?: string;
}) {
  const r = 49.63;
  const points = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");

  return (
    <g>
      <polygon
        points={points}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
        strokeDasharray={dashed ? "3 3" : undefined}
      />
      {subtitle ? (
        <>
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fill={titleColor}
            fontSize="10.5"
            fontWeight="600"
          >
            {title}
          </text>
          <text
            x={cx}
            y={cy + 10}
            textAnchor="middle"
            fill={subtitleColor}
            fontSize="10"
            fontWeight="500"
          >
            {subtitle}
          </text>
        </>
      ) : (
        <text
          x={cx}
          y={cy + 3.5}
          textAnchor="middle"
          fill={titleColor}
          fontSize="10.5"
          fontWeight="500"
        >
          {title}
        </text>
      )}
    </g>
  );
}

function PlanningHoneycombDiagram() {
  return (
    <svg
      viewBox="0 0 460 320"
      className="h-auto w-full max-w-[460px]"
      role="img"
      aria-label="Intelligent Planning connected modules diagram"
    >
      <HexagonNode
        cx={74}
        cy={160}
        fill="#ECEBE6"
        stroke="#B8B6AF"
        dashed
        title="Network"
        titleColor="#4B5563"
      />
      <HexagonNode
        cx={152}
        cy={114.5}
        fill="#ECEBE6"
        stroke="#B8B6AF"
        dashed
        title="Fleet"
        titleColor="#4B5563"
      />
      <HexagonNode
        cx={152}
        cy={205.5}
        fill="#ECEBE6"
        stroke="#B8B6AF"
        dashed
        title="Maintenance"
        titleColor="#4B5563"
      />
      <HexagonNode
        cx={230}
        cy={69}
        fill="#C9E8D6"
        stroke="#2E9E63"
        title="Fatigue"
        titleColor="#065F46"
      />
      <HexagonNode
        cx={230}
        cy={160}
        fill="#061224"
        stroke="#35B9FF"
        title="Intelligent"
        subtitle="Planning"
        titleColor="#FFFFFF"
        subtitleColor="#35B9FF"
      />
      <HexagonNode
        cx={230}
        cy={251}
        fill="#D5E4FF"
        stroke="#3B71E8"
        title="Shift Reporting"
        titleColor="#1E3A8A"
      />
      <HexagonNode
        cx={308}
        cy={114.5}
        fill="#C8EFF9"
        stroke="#0EA5E9"
        title="Competency"
        titleColor="#0369A1"
      />
      <HexagonNode
        cx={308}
        cy={205.5}
        fill="#DFD3F8"
        stroke="#7C3AED"
        title="Performance"
        titleColor="#5B21B6"
      />
      <HexagonNode
        cx={386}
        cy={160}
        fill="#ECEBE6"
        stroke="#B8B6AF"
        dashed
        title="Worksite"
        titleColor="#4B5563"
      />
    </svg>
  );
}

const TOTAL_STEPS = 3;

interface ProductsSectionProps {
  heading?: string;
}

export default function ProductsSection({ heading }: ProductsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onWheel = (e: WheelEvent) => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      // Only convert vertical mouse-wheel scrolling when there is no horizontal swipe
      if (Math.abs(e.deltaX) === 0 && Math.abs(e.deltaY) > 0) {
        const scrollingRight = e.deltaY > 0;
        const canScrollRight = track.scrollLeft < maxScroll - 1;
        const canScrollLeft = track.scrollLeft > 1;

        if ((scrollingRight && canScrollRight) || (!scrollingRight && canScrollLeft)) {
          e.preventDefault();
          track.scrollLeft = Math.max(
            0,
            Math.min(maxScroll, track.scrollLeft + e.deltaY)
          );
        }
      }
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  const scrollToStep = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, nextIndex));
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const targetLeft =
      TOTAL_STEPS > 1 ? (maxScroll * clamped) / (TOTAL_STEPS - 1) : 0;

    track.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = Math.max(0, Math.min(1, track.scrollLeft / maxScroll));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `translateX(${ratio * (TOTAL_STEPS - 1) * 100}%)`;
    }
    const step = Math.round(ratio * (TOTAL_STEPS - 1));
    setActiveIndex((prev) => (prev !== step ? step : prev));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragStateRef.current.isDown) return;
    e.preventDefault();
    const walk = e.pageX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.startScrollLeft - walk;
  };

  const stopDragging = () => {
    dragStateRef.current.isDown = false;
  };

  return (
    <section
      id="products"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1664px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rotate-45 bg-[#0088CC]"
            aria-hidden="true"
          />
          <span className="h-px w-8 bg-[#0088CC]" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
            Our Products
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:min-h-[76px] lg:text-[48px] lg:leading-[76px]">
          {heading ? (
            (() => {
              const words = heading.trim().split(" ");
              const last = words.pop();
              return (
                <>
                  {words.length ? `${words.join(" ")} ` : ""}
                  <span className="text-[#0095D9]">{last}</span>
                </>
              );
            })()
          ) : (
            <>
              What We <span className="text-[#0095D9]">Develop</span>
            </>
          )}
        </h2>
      </div>

      <div className="mt-10 w-full sm:mt-12">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="flex cursor-grab gap-5 overflow-x-auto pb-4 pl-6 pr-6 select-none active:cursor-grabbing sm:pl-10 sm:pr-10 lg:pl-[max(3rem,calc((100vw-1664px)/2+3rem))] lg:pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Slide 1: Intelligent Planning (1318 x 640 Hug) */}
          <div className="flex w-[88vw] shrink-0 snap-start flex-col gap-2 sm:w-[680px] lg:h-[640px] lg:w-[1318px] lg:flex-row">
            <article className="flex h-[640px] flex-1 flex-col justify-between rounded-[20px] bg-[#E7F3EE] p-7 sm:p-10">
              <div>
                <Image
                  src="/images/intelligent-planning-icon.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <p className="mt-6 text-[18px] font-medium uppercase leading-[28px] tracking-[0.02em] text-[#008FDB]">
                  Intelligent Planning
                </p>
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black sm:text-[24px] sm:leading-[38px]">
                  The Right People. The Right Skills. The Right Task. At The
                  Right Time
                </h3>
                <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  Intelligent resource and shift planning for safety-critical
                  operations.
                  <br />
                  Bring workforce availability, fatigue intelligence, competency
                  requirements and task demands together into one connected
                  planning environment.
                </p>
                <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  Unlike traditional scheduling systems, our approach considers
                  not only the workforce, but the demands of the task itself.
                </p>
              </div>

              <Link
                href="/solutions/intelligent-planning"
                className="mt-8 inline-flex w-fit items-center gap-2.5 text-[16px] font-medium leading-[24px] tracking-[0.01em] text-[#008FDB] transition-opacity hover:opacity-80"
              >
                <span>Explore Intelligent Planning</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            <div className="flex h-[640px] w-full items-center justify-center rounded-[20px] bg-[#F4F2E4] p-6 sm:p-10 lg:w-[540px] lg:shrink-0">
              <PlanningHoneycombDiagram />
            </div>
          </div>

          {/* Slide 2: Bespoke Solutions (1318 x 640 Hug) */}
          <div className="flex w-[88vw] shrink-0 snap-start flex-col gap-2 sm:w-[680px] lg:h-[640px] lg:w-[1318px] lg:flex-row">
            <article className="flex h-[640px] flex-1 flex-col justify-between rounded-[20px] bg-[#F9F5E8] p-7 sm:p-10">
              <div>
                <Image
                  src="/images/bespoke-solutions-icon.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <p className="mt-6 text-[18px] font-medium uppercase leading-[28px] tracking-[0.02em] text-[#008FDB]">
                  Bespoke Solutions
                </p>
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black sm:text-[24px] sm:leading-[38px]">
                  Your Challenges. Our Innovation.
                </h3>
                <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  Software designed around your business. Not the other way
                  around.
                  <br />
                  We work collaboratively with clients to design, develop and
                  integrate practical software solutions that fit their people,
                  processes and operating environments.
                </p>
              </div>

              <Link
                href="/solutions/bespoke-solutions"
                className="mt-8 inline-flex w-fit items-center gap-2.5 text-[16px] font-medium leading-[24px] tracking-[0.01em] text-[#008FDB] transition-opacity hover:opacity-80"
              >
                <span>Explore Bespoke Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            <div className="flex h-[640px] w-full items-center justify-center rounded-[20px] bg-[#FDF5F5] p-6 sm:p-10 lg:w-[540px] lg:shrink-0">
              <BespokeSolutionDiagram />
            </div>
          </div>

          {/* Slide 3: Asset Intelligence (1318 x 640 Hug) */}
          <div className="flex w-[88vw] shrink-0 snap-start flex-col gap-2 sm:w-[680px] lg:h-[640px] lg:w-[1318px] lg:flex-row">
            <article className="flex h-[640px] flex-1 flex-col justify-between rounded-[20px] bg-[#F7F2FC] p-7 sm:p-10">
              <div>
                <Image
                  src="/images/asset-intelligence-icon.png"
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
                <p className="mt-6 text-[18px] font-medium uppercase leading-[28px] tracking-[0.02em] text-[#008FDB]">
                  Asset Intelligence
                </p>
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black sm:text-[24px] sm:leading-[38px]">
                  From Information to Action.
                </h3>
                <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  Go beyond traditional monitoring and reporting.
                  <br />
                  Connect asset condition, operational performance and
                  maintenance information to develop meaningful insights,
                  identify improvement opportunities and support better
                  decisions.
                </p>
              </div>

              <Link
                href="/solutions/asset-intelligence"
                className="mt-8 inline-flex w-fit items-center gap-2.5 text-[16px] font-medium leading-[24px] tracking-[0.01em] text-[#008FDB] transition-opacity hover:opacity-80"
              >
                <span>Explore Asset Intelligence</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>

            <div className="flex h-[640px] w-full items-center justify-center rounded-[20px] bg-[#EFF6EA] p-6 sm:p-10 lg:w-[540px] lg:shrink-0">
              <AssetIntelligenceDiagram />
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar & navigation arrows */}
      <div className="mx-auto mt-8 flex w-full max-w-[1664px] items-center gap-6 px-6 sm:px-10 lg:px-12">
        <div className="relative h-[2px] flex-1 overflow-hidden bg-[#E5E7EB]">
          <div
            ref={progressBarRef}
            className="h-full bg-[#111827]"
            style={{
              width: `${100 / TOTAL_STEPS}%`,
              transform: "translateX(0%)",
            }}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToStep(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous product"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D5DB] text-[#111827] transition-colors hover:border-[#111827] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToStep(activeIndex + 1)}
            disabled={activeIndex === TOTAL_STEPS - 1}
            aria-label="Next product"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D5DB] text-[#111827] transition-colors hover:border-[#111827] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
