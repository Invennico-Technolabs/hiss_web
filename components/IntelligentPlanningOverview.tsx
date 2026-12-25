"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface IntelligentPlanningOverviewProps {
  id?: string;
  topHighlight?: string;
  firstParagraph?: ReactNode;
  secondParagraph?: ReactNode;
  bottomHighlight?: string;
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

export default function IntelligentPlanningOverview({
  id,
  topHighlight = "Intelligent resource planning for safety-critical and shift-based operations.",
  firstParagraph,
  secondParagraph,
  bottomHighlight = "Smarter Planning. Better Decisions. Safer Operations.",
}: IntelligentPlanningOverviewProps) {
  const [firstParaProgress, setFirstParaProgress] = useState(0);
  const [secondParaProgress, setSecondParaProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const firstParaRef = useRef<HTMLParagraphElement>(null);
  const secondParaRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const firstPara = firstParaRef.current;
    const secondPara = secondParaRef.current;

    if (!section || !firstPara || !secondPara) return;

    const handleScroll = () => {
      const sectionRect = section.getBoundingClientRect();

      // Calculate how far the section has scrolled through the viewport
      const sectionTop = sectionRect.top;
      const sectionBottom = sectionRect.bottom;
      const windowHeight = window.innerHeight;

      // Calculate progress based on section position in viewport
      let overallProgress = 0;
      if (sectionTop < windowHeight && sectionBottom > 0) {
        // Section is in viewport
        const totalSectionHeight = sectionRect.height;
        const scrolledPast = Math.max(0, -sectionTop);
        overallProgress = Math.min(1, scrolledPast / (totalSectionHeight * 0.4));
      }

      // First paragraph: 0 to 0.5 of overall progress
      if (overallProgress < 0.5) {
        setFirstParaProgress(overallProgress * 2);
        setSecondParaProgress(0);
      } else {
        setFirstParaProgress(1);
        // Second paragraph: 0.5 to 1.0 of overall progress
        setSecondParaProgress((overallProgress - 0.5) * 2);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const defaultFirstParagraph = "Planning is about more than knowing who is available. HISS Intelligent Planning brings workforce availability, competencies, fatigue intelligence, shift requirements and task demands together into one connected planning environment.";
  const defaultSecondParagraph = "Designed for complex, safety-critical and shift-based operations, our approach helps organisations make more informed decisions about how people are planned and allocated to work. Unlike traditional scheduling systems, we consider not only the workforce, but also the demands of the work itself.";

  return (
    <section
      id={id}
      ref={sectionRef}
      className="flex w-full items-center bg-white py-16 sm:py-24 lg:min-h-[844px] lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 text-center sm:px-10">
        <p className="text-[22px] font-[450] leading-[34px] tracking-[0.02em] text-[#008FDB] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {topHighlight}
        </p>

        <p
          ref={firstParaRef}
          className="mt-8 text-[22px] font-normal leading-[34px] tracking-[0.02em] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]"
        >
          {typeof firstParagraph === "string" ? (
            <WordByWordText text={firstParagraph} progress={firstParaProgress} />
          ) : firstParagraph ?? (
            <WordByWordText text={defaultFirstParagraph} progress={firstParaProgress} />
          )}
        </p>

        <p
          ref={secondParaRef}
          className="mt-8 text-[22px] font-normal leading-[34px] tracking-[0.02em] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]"
        >
          {typeof secondParagraph === "string" ? (
            <WordByWordText text={secondParagraph} progress={secondParaProgress} />
          ) : (
            <WordByWordText text={defaultSecondParagraph} progress={secondParaProgress} />
          )}
        </p>

        <p className="mt-10 text-[22px] font-[450] leading-[34px] tracking-[0.02em] text-[#008FDB] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {bottomHighlight}
        </p>
      </div>
    </section>
  );
}
