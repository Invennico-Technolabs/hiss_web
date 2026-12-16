"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PillButton from "@/components/PillButton";

interface ApproachSectionProps {
  sectionId?: string;
  eyebrow?: string | null;
  heading?: ReactNode | null;
  body?: ReactNode;
  highlight?: string | null;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  image?: string;
  imageAlt?: string;
  imageWidthClass?: string;
  imageHeightClass?: string;
  contentWidthClass?: string;
  containerWidthClass?: string;
  headingClassName?: string;
}

function WordByWordText({
  text,
  progress,
}: {
  text: string;
  progress: number;
}) {
  const words = text.split(" ");
  const coloredWordCount = Math.floor(progress * words.length);

  return (
    <>
      {words.map((word, index) => (
        <span
          key={index}
          className="transition-colors duration-150 ease-out"
          style={{
            color: index < coloredWordCount ? "#061426" : "#656C75",
          }}
        >
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export default function ApproachSection({
  sectionId = "about",
  eyebrow = "Our Approach",
  heading,
  body,
  highlight = "We believe software should adapt to you.",
  ctaLabel = "Discover Our Approach",
  ctaHref = "/about",
  secondaryCtaLabel,
  secondaryCtaHref = "/under-construction",
  image = "/images/approach-building.png",
  imageAlt = "HISS building facade",
  imageWidthClass = "lg:w-[500px] xl:w-[660px] 2xl:w-[820px]",
  imageHeightClass = "lg:h-[520px] xl:h-[640px] 2xl:h-[720px]",
  contentWidthClass = "max-w-[1040px]",
  containerWidthClass = "max-w-[1664px]",
  headingClassName = "lg:text-[44px] lg:leading-[64px] xl:text-[48px] xl:leading-[76px]",
}: ApproachSectionProps) {
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const sectionRect = section.getBoundingClientRect();
      const sectionTop = sectionRect.top;
      const sectionBottom = sectionRect.bottom;
      const windowHeight = window.innerHeight;

      // Calculate progress based on section position in viewport
      let overallProgress = 0;
      if (sectionTop < windowHeight && sectionBottom > 0) {
        // Section is in viewport
        const scrolledPast = Math.max(0, -sectionTop);
        const totalSectionHeight = sectionRect.height;
        overallProgress = Math.min(1, scrolledPast / (totalSectionHeight * 0.5));
      }

      setProgress(overallProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const renderBody = () => {
    if (body === undefined) {
      return (
        <p>
          <WordByWordText
            text="We believe the best technology starts with understanding the people who use it. Great software should be intuitive, practical and designed around the realities of everyday work. Our approach combines operational understanding, collaborative development and user-centred design to create solutions that work in practice. We don't believe businesses should have to change to accommodate generic software."
            progress={progress}
          />
        </p>
      );
    }

    if (typeof body === "string") {
      return (
        <p>
          <WordByWordText
            text={body}
            progress={progress}
          />
        </p>
      );
    }

    return body;
  };

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        className={`flex w-full flex-col gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${containerWidthClass === "max-w-[1664px]"
            ? "lg:pl-[max(3rem,calc((100vw-1664px)/2+3rem))] lg:pr-0"
            : `mx-auto ${containerWidthClass} lg:px-12`
          }`}
      >
        <div className={`w-full min-w-0 flex-1 ${contentWidthClass}`}>
          {eyebrow && (
            <div className="flex items-center gap-2.5">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
                {eyebrow}
              </span>
            </div>
          )}

          {heading !== null && (
            <h2
              className={`mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl ${headingClassName}`}
            >
              {heading ?? (
                <>
                  Built Around Your World. Designed for{" "}

                  <span className="text-[#008FDB]">Your People</span>.
                </>
              )}
            </h2>
          )}

          <div
            className={`${heading !== null || eyebrow ? "mt-6" : ""
            } w-full text-[16px] font-normal leading-[28px] tracking-[0.02em] sm:text-[18px] lg:text-[20px] lg:leading-[34px]`}
          >
          {renderBody()}
        </div>

        {highlight && (
          <p className="mt-6 text-[18px] font-medium leading-[30px] tracking-[0.01em] text-[#008FDB] sm:text-[20px]">
            {highlight}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
          <PillButton
            href={ctaHref}
            label={ctaLabel}
            className="h-[56px] gap-4 rounded-full border border-[#061426]/70 bg-white pl-7 pr-[6px] text-[18px] font-medium leading-[26px] tracking-normal text-[#061426] transition-colors hover:border-[#061426]"
            circleClassName="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]"
            iconClassName="h-5 w-5 stroke-[1.75]"
          />

          {secondaryCtaLabel && (
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center gap-2.5 text-[18px] font-medium leading-[26px] tracking-normal text-[#061426] transition-colors hover:text-[#008FDB]"
            >
              <span>{secondaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>

      <div
        className={`relative h-[400px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[520px] sm:rounded-[24px] ${imageHeightClass} ${imageWidthClass}`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 934px"
          className="object-cover object-center"
        />
      </div>
    </div>
    </section >
  );
}
