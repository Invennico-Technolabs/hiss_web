import type { ReactNode } from "react";

interface IntelligentPlanningOverviewProps {
  id?: string;
  topHighlight?: string;
  firstParagraph?: ReactNode;
  secondParagraph?: ReactNode;
  bottomHighlight?: string;
}

export default function IntelligentPlanningOverview({
  id,
  topHighlight = "Intelligent resource planning for safety-critical and shift-based operations.",
  firstParagraph,
  secondParagraph,
  bottomHighlight = "Smarter Planning. Better Decisions. Safer Operations.",
}: IntelligentPlanningOverviewProps) {
  return (
    <section
      id={id}
      className="flex w-full items-center bg-white py-16 sm:py-24 lg:min-h-[844px] lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 text-center sm:px-10">
        <p className="text-[22px] font-[450] leading-[34px] tracking-[0.02em] text-[#008FDB] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {topHighlight}
        </p>

        <p className="mt-8 text-[22px] font-normal leading-[34px] tracking-[0.02em] text-[#656C75] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {firstParagraph ?? (
            <>
              <span className="text-[#061426]">
                Planning is about more than knowing who is available.
                <br className="hidden lg:block" /> HISS Intelligent Planning
                brings workforce availability, competencies, fatigue{" "}
              </span>
              <span className="text-[#656C75]">
                intelligence, shift requirements and task demands together into
                one connected planning environment.
              </span>
            </>
          )}
        </p>

        <p className="mt-8 text-[22px] font-normal leading-[34px] tracking-[0.02em] text-[#656C75] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {secondParagraph ??
            "Designed for complex, safety-critical and shift-based operations, our approach helps organisations make more informed decisions about how people are planned and allocated to work. Unlike traditional scheduling systems, we consider not only the workforce, but also the demands of the work itself."}
        </p>

        <p className="mt-10 text-[22px] font-[450] leading-[34px] tracking-[0.02em] text-[#008FDB] sm:text-[26px] sm:leading-[42px] lg:text-[32px] lg:leading-[54px]">
          {bottomHighlight}
        </p>
      </div>
    </section>
  );
}
