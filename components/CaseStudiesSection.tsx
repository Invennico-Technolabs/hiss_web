import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PillButton from "@/components/PillButton";

export interface CaseStudy {
  title: string;
  image: string;
  alt: string;
  cardBg: string;
  imageFirst: boolean;
  tags?: string[];
}

interface CaseStudiesSectionProps {
  eyebrow?: string;
  heading?: ReactNode;
  description?: ReactNode | null;
  bgClassName?: string;
  maxWidthClass?: string;
  studies?: CaseStudy[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Machine Performance Intelligence",
    image: "/images/case-study-image.png",
    alt: "Machine Performance Intelligence case study",
    cardBg: "bg-[#E8EEF4]",
    imageFirst: true,
  },
  {
    title: "Smart Mapping & Operational Visibility",
    image: "/images/case-study-2.png",
    alt: "Smart Mapping & Operational Visibility case study",
    cardBg: "bg-[#F7ECF2]",
    imageFirst: false,
  },
  {
    title: "Environmental Intelligence & Sand Mitigation",
    image: "/images/case-study-3.png",
    alt: "Environmental Intelligence & Sand Mitigation case study",
    cardBg: "bg-[#F3F0DF]",
    imageFirst: true,
  },
];

function CaseStudyRow({ study }: { study: CaseStudy }) {
  const imageCard = (
    <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] bg-[#0F2035] sm:h-[300px] lg:h-[600px] lg:w-[840px] lg:shrink-0">
      <Image
        src={study.image}
        alt={study.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 840px"
        className="object-cover object-center"
      />
      {study.tags && study.tags.length > 0 && (
        <div
          className={`absolute bottom-4 z-10 flex flex-wrap gap-2 ${
            study.imageFirst ? "left-4" : "right-4 justify-end"
          }`}
        >
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white px-2 py-1 text-[10px] font-medium uppercase leading-none tracking-[0.06em] text-[#061426] shadow-xs sm:px-3 sm:py-1.5 sm:text-[11px]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  const infoCard = (
    <article
      className={`flex min-h-[200px] w-full flex-1 flex-col justify-between rounded-[20px] p-5 sm:min-h-[280px] sm:p-7 lg:h-[600px] lg:p-9 ${study.cardBg}`}
    >
      <div>
        <h3 className="text-[18px] font-medium leading-[26px] tracking-[0.01em] text-[#061426] sm:text-[22px] sm:leading-[32px] lg:text-[24px] lg:leading-[38px]">
          {study.title}
        </h3>
      </div>

      <div className="mt-4 sm:mt-8">
        <PillButton
          href="/contact-us"
          label="Request More Information"
          className="h-[44px] w-fit gap-3 rounded-full border border-[#061426]/60 bg-transparent pl-5 pr-[4px] text-[14px] font-medium leading-[20px] tracking-normal text-[#061426] transition-colors hover:border-[#061426] sm:h-[52px] sm:gap-4 sm:pl-6 sm:pr-[5px] sm:text-[16px] sm:leading-[24px]"
          circleClassName="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426] sm:h-10 sm:w-10"
          iconClassName="h-3 w-3 stroke-[2] sm:h-4 sm:w-4"
        />
      </div>
    </article>
  );

  return (
    <div
      className={`flex flex-col gap-3 sm:gap-4 lg:items-stretch ${study.imageFirst ? "lg:flex-row" : "lg:flex-row-reverse"
        }`}
    >
      {imageCard}
      {infoCard}
    </div>
  );
}

export default function CaseStudiesSection({
  eyebrow = "Case Studies",
  heading,
  description,
  bgClassName = "bg-[#F4F7FA]",
  maxWidthClass = "max-w-[1664px] px-6 sm:px-10 lg:px-12",
  studies = CASE_STUDIES,
}: CaseStudiesSectionProps) {
  const defaultDescription = (
    <>
      Our experience spans complex operational environments, intelligent
      software and practical technology solutions.
      <br />
      Discover examples of the challenges and technologies that shape our
      approach.
    </>
  );

  const resolvedDescription =
    description === undefined ? defaultDescription : description;

  return (
    <section
      id="case-studies"
      className={`w-full py-16 sm:py-20 lg:py-24 ${bgClassName}`}
    >
      <div className={`mx-auto w-full ${maxWidthClass}`}>
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
            {eyebrow}
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[48px] lg:leading-[70px]">
          {heading ?? (
            <>
              Exploring Challenges. Creating{" "}
              <span className="text-[#008FDB]">Solutions</span>.
            </>
          )}
        </h2>

        {resolvedDescription !== null && (
          <p className="mt-4 max-w-[780px] text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
            {resolvedDescription}
          </p>
        )}

        <div className="mt-10 flex flex-col gap-4">
          {studies.map((study) => (
            <CaseStudyRow key={study.title} study={study} />
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            href="/case-studies"
            className="group flex items-center gap-1 text-[18px] font-medium leading-[24px] tracking-normal text-[#0FACFF]"
          >
            View All Case Studies
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
