"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface WorkStep {
  title: string;
  description: string;
  icon: string;
}

interface HowWeWorkSectionProps {
  items?: WorkStep[];
}

const DEFAULT_ITEMS: WorkStep[] = [
  {
    title: "UNDERSTAND",
    description:
      "We listen, observe and learn. We work with your teams to understand the people, processes, existing systems and operational environment.",
    icon: "/images/bespoke-cards/understand.svg",
  },
  {
    title: "DESIGN",
    description:
      "We develop the right approach together. We focus on intuitive solutions that address the requirements of the organisation and its users. User experience is considered from the beginning, not added at the end of development.",
    icon: "/images/bespoke-cards/desgin.svg",
  },
  {
    title: "DEVELOP",
    description:
      "We turn ideas into working technology. Using modern software engineering and integration capabilities, we build solutions around agreed requirements.",
    icon: "/images/bespoke-cards/develop.svg",
  },
  {
    title: "EVOLVE",
    description:
      "We support improvement over time. As organisations change, their technology should be able to adapt.",
    icon: "/images/bespoke-cards/evolve.svg",
  },
];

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

export default function HowWeWorkSection({
  items = DEFAULT_ITEMS,
}: HowWeWorkSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });
  const [isScrolled, setIsScrolled] = useState(false);

  const isScrollableTrack = items.length > 3;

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
      <div className="mx-auto mb-10 w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            How We Work
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
          We Start by <span className="text-[#008FDB]">Understanding</span> Your World.
        </h2>
      </div>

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
            : "mx-auto flex w-full max-w-[1440px] flex-col items-stretch gap-5 px-6 sm:px-10 lg:min-h-[383px] lg:flex-row lg:items-start lg:gap-0 lg:px-12"
        }
      >
        {items.map((item, index) => (
          <div key={item.title} className="contents">
            <article
              className={`min-h-[238px] w-full shrink-0 rounded-[20px] bg-[#F5F6F7] p-7 transition-[margin] duration-300 sm:p-8 ${
                isScrollableTrack ? "lg:w-[437.33px]" : "lg:flex-1"
              } ${isScrolled ? "lg:mt-0" : cardOffsets[index] ?? ""}`}
            >
              <Image
                src={item.icon}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <h3 className="mt-5 text-[22px] font-[450] leading-none tracking-normal text-[#061426] sm:text-[24px]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                {item.description}
              </p>
            </article>

            {index < items.length - 1 && (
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
