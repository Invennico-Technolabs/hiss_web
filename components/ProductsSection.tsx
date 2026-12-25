"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TOTAL_STEPS = 3;

interface ProductsSectionProps {
  heading?: string;
}

export default function ProductsSection({ heading }: ProductsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, startScrollLeft: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [animationState, setAnimationState] = useState(() => {
    // Initialize to 6 on server (no animation) to avoid hydration mismatch
    return 6;
  });

  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    // Set scroll-margin-top based on screen size
    const updateScrollMargin = () => {
      if (sectionRef.current) {
        sectionRef.current.style.scrollMarginTop = window.innerWidth >= 640 ? '92px' : '72px';
      }
    };
    updateScrollMargin();
    window.addEventListener('resize', updateScrollMargin);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateScrollMargin);
    };
  }, []);

  useEffect(() => {
    // Sequential animation for mobile view only
    if (!mounted) return;
    const isMobile = window.innerWidth < 1024;
    if (!isMobile) {
      return;
    }

    // Reset to 0 for mobile animation - wrapped in timeout to avoid setState in effect warning
    const resetTimeout = setTimeout(() => setAnimationState(0), 0);

    const intervals: NodeJS.Timeout[] = [resetTimeout];

    // Animation sequence: 1st details, 1st image, 2nd details, 2nd image, 3rd details, 3rd image
    for (let i = 1; i <= 6; i++) {
      const timeout = setTimeout(() => {
        setAnimationState(i);
      }, i * 600); // 600ms delay between each element
      intervals.push(timeout);
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setAnimationState(6);
        intervals.forEach(clearTimeout);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      intervals.forEach(clearTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [mounted]);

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
      ref={sectionRef}
      id="products"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1664px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#0088CC]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#0088CC]" />
          </span>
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
        {/* Mobile vertical stack */}
        <div className="flex flex-col gap-8 px-6 pb-4 lg:hidden">
          {/* Slide 1: Intelligent Planning */}
          <div className="flex flex-col gap-4">
            <article className={`flex flex-col justify-between rounded-[20px] bg-[#E7F3EE] p-7 transition-all duration-700 ease-out ${mounted && animationState >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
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
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black">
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

            <div className={`flex w-full items-center justify-center rounded-[20px] bg-[#F4F2E4] p-6 transition-all duration-700 ease-out ${mounted && animationState >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Image
                src="/images/HomeProduct/intelligetPlanning.svg"
                alt="Intelligent Planning"
                width={550}
                height={380}
                className="h-auto w-full max-w-[550px]"
              />
            </div>
          </div>

          {/* Slide 2: Bespoke Solutions */}
          <div className="flex flex-col gap-4">
            <article className={`flex flex-col justify-between rounded-[20px] bg-[#F9F5E8] p-7 transition-all duration-700 ease-out ${mounted && animationState >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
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
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black">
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

            <div className={`flex w-full items-center justify-center rounded-[20px] bg-[#FDF5F5] p-6 transition-all duration-700 ease-out ${mounted && animationState >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Image
                src="/images/HomeProduct/bespokeSolution.svg"
                alt="Bespoke Solutions"
                width={550}
                height={430}
                className="h-auto w-full max-w-[550px]"
              />
            </div>
          </div>

          {/* Slide 3: Asset Intelligence */}
          <div className="flex flex-col gap-4">
            <article className={`flex flex-col justify-between rounded-[20px] bg-[#F7F2FC] p-7 transition-all duration-700 ease-out ${mounted && animationState >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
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
                <h3 className="mt-3 text-[22px] font-medium leading-[32px] tracking-[0.01em] text-black">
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

            <div className={`flex w-full items-center justify-center rounded-[20px] bg-[#EFF6EA] p-6 transition-all duration-700 ease-out ${mounted && animationState >= 6 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <Image
                src="/images/HomeProduct/assetIntelligent.svg"
                alt="Asset Intelligence"
                width={550}
                height={430}
                className="h-auto w-full max-w-[550px]"
              />
            </div>
          </div>
        </div>

        {/* Desktop horizontal scroll */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="hidden lg:flex cursor-grab gap-5 overflow-x-auto pb-4 pl-6 pr-6 select-none active:cursor-grabbing lg:pl-[max(3rem,calc((100vw-1664px)/2+3rem))] lg:pr-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
              <Image
                src="/images/HomeProduct/intelligetPlanning.svg"
                alt="Intelligent Planning"
                width={550}
                height={380}
                className="h-auto w-full max-w-[550px]"
              />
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
              <Image
                src="/images/HomeProduct/bespokeSolution.svg"
                alt="Bespoke Solutions"
                width={550}
                height={430}
                className="h-auto w-full max-w-[550px]"
              />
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
              <Image
                src="/images/HomeProduct/assetIntelligent.svg"
                alt="Asset Intelligence"
                width={550}
                height={430}
                className="h-auto w-full max-w-[550px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar & navigation arrows - desktop only */}
      <div className="mx-auto mt-8 hidden w-full max-w-[1664px] items-center gap-6 px-6 sm:px-10 lg:px-12 lg:flex">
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
