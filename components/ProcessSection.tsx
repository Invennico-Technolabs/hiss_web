"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export interface ProcessStep {
  title: string;
  description: string;
  icon?: ReactNode;
  iconSrc?: string;
}

interface ProcessSectionProps {
  eyebrow?: string;
  heading?: ReactNode;
  maxWidthClass?: string;
  steps?: ProcessStep[];
}

function StepConnector({ straight }: { straight: boolean }) {
  return (
    <div
      className="relative hidden shrink-0 items-center justify-center lg:flex lg:h-[96px] lg:w-16"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 96"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={
            straight
              ? "M0 48 L64 48"
              : "M0 16 C28 16, 20 48, 32 48 C44 48, 36 80, 64 80"
          }
          stroke="#D1D5DB"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>
      <span className="absolute flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#4B5563] shadow-xs">
        <ChevronRight className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

const DEFAULT_STEPS: ProcessStep[] = [
  {
    title: "Understand",
    description:
      "We start by understanding your business, operational challenges, assets and the people behind your processes.",
    iconSrc: "/images/understand.svg",
  },
  {
    title: "Analyse",
    description:
      "We connect relevant data, processes and systems to uncover meaningful insights and opportunities for improvement.",
    iconSrc: "/images/analyze.svg",
  },
  {
    title: "Deliver",
    description:
      "We turn understanding and analysis into practical technology solutions that support clearer decisions and better operations.",
    iconSrc: "/images/deliver.svg",
  },
];

export default function ProcessSection({
  eyebrow,
  heading,
  maxWidthClass = "max-w-[1664px]",
  steps = DEFAULT_STEPS,
}: ProcessSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });
  const [isScrolled, setIsScrolled] = useState(false);

  const isScrollableTrack = steps.length > 3;

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isScrollableTrack) return;

    const onWheel = (e: WheelEvent) => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;

      if (Math.abs(e.deltaX) === 0 && Math.abs(e.deltaY) > 0) {
        const scrollingRight = e.deltaY > 0;
        const canScrollRight = track.scrollLeft < maxScroll - 1;
        const canScrollLeft = track.scrollLeft > 1;

        if (
          (scrollingRight && canScrollRight) ||
          (!scrollingRight && canScrollLeft)
        ) {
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
  }, [isScrollableTrack]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const scrolled = track.scrollLeft > 4;
    setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !isScrollableTrack) return;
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

  const cardOffsets = ["", "lg:mt-16", "lg:mt-32", "lg:mt-48"];
  const connectorOffsets = ["lg:mt-20", "lg:mt-36", "lg:mt-52"];

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {(eyebrow || heading) && (
        <div
          className={`mx-auto mb-10 w-full ${maxWidthClass} px-6 sm:px-10 lg:px-12`}
        >
          {eyebrow && (
            <div className="flex items-center gap-2.5">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
                {eyebrow}
              </span>
            </div>
          )}

          {heading && (
            <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
              {heading}
            </h2>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={
          isScrollableTrack
            ? "flex w-full cursor-grab flex-col items-stretch gap-5 overflow-x-auto px-6 pb-4 select-none active:cursor-grabbing sm:px-10 lg:min-h-[383px] lg:flex-row lg:items-start lg:gap-0 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : `mx-auto flex w-full ${maxWidthClass} flex-col items-stretch gap-5 px-6 sm:px-10 lg:min-h-[383px] lg:flex-row lg:items-start lg:gap-0 lg:px-12`
        }
      >
        {steps.map((step, index) => (
          <div key={step.title} className="contents">
            <article
              className={`min-h-[238px] w-full shrink-0 rounded-[20px] bg-[#F5F6F7] p-7 transition-[margin] duration-300 sm:p-8 ${
                isScrollableTrack ? "lg:w-[437.33px]" : "lg:flex-1"
              } ${isScrolled ? "lg:mt-0" : cardOffsets[index] ?? ""}`}
            >
              {step.iconSrc ? (
                <Image
                  src={step.iconSrc}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
              ) : (
                step.icon
              )}
              <h3 className="mt-5 text-[22px] font-[450] leading-none tracking-normal text-[#061426] sm:text-[24px]">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                {step.description}
              </p>
            </article>

            {index < steps.length - 1 && (
              <div
                className={`transition-[margin] duration-300 ${
                  isScrolled ? "lg:mt-20" : connectorOffsets[index] ?? ""
                }`}
              >
                <StepConnector straight={isScrolled} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
