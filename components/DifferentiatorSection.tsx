"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { CheckCircle2, X, Plus } from "lucide-react";

export interface DifferentiatorCard {
  eyebrow: string;
  title: string;
  bg: string;
  icon?: string;
  iconNode?: ReactNode;
  paragraphs?: string[];
  bullets?: string[];
  objective?: string;
}

interface DifferentiatorSectionProps {
  eyebrow?: string;
  heading?: ReactNode;
  description?: ReactNode;
  cards?: DifferentiatorCard[];
  showImage?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  disableAccordion?: boolean;
  sideBySideCards?: boolean;
}

const INDEX_CARDS: DifferentiatorCard[] = [
  {
    eyebrow: "Fatigue Impact Index",
    title: "Understanding the Fatigue Demands of Work.",
    bg: "bg-[#F7F7F8]",
    icon: "/images/differentiator-icons/icon-0/solutions/Group.svg",
    paragraphs: [
      "Our Fatigue Impact Index considers the demands of specific tasks alongside working patterns and fatigue modelling. Our approach is informed by biomathematical fatigue modelling principles and uses assumed rest rather than monitoring actual sleep.",
      "Task-based risk assessments help account for the differing demands of operational activities. This supports estimates of fatigue-related planning risk and helps organisations consider how schedules and task demands may influence fatigue exposure.",
    ],
    objective:
      "Better-informed scheduling, task allocation and fatigue risk management.",
  },
  {
    eyebrow: "Competency Impact Index",
    title: "Understanding the Competency Demands of Work.",
    bg: "bg-[#F7F7F8]",
    icon: "/images/differentiator-icons/icon-1/solutions/Frame.svg",
    paragraphs: [
      "Different operational activities require different levels of knowledge, skill, experience and judgement. Our Competency Impact Index considers the competency requirements and risk characteristics of individual tasks.",
      "By connecting these assessments with workforce qualifications and authorisations, organisations can better understand the capabilities needed to undertake planned work.",
    ],
    objective:
      "Support resource allocation decisions that reflect the competency demands of individual activities.",
  },
];

export default function DifferentiatorSection({
  eyebrow = "What Makes HISS Different",
  heading,
  description,
  cards = INDEX_CARDS,
  showImage = false,
  imageSrc = "/images/fatigueManagment.webp",
  imageAlt = "Fatigue Management Dashboard",
  disableAccordion = false,
  sideBySideCards = false,
}: DifferentiatorSectionProps) {
  const [openCardIndex, setOpenCardIndex] = useState(0);

  const toggleCard = (index: number) => {
    // If clicking the already open card, switch to the other one
    if (openCardIndex === index) {
      setOpenCardIndex(index === 0 ? 1 : 0);
    } else {
      // Otherwise, open the clicked card
      setOpenCardIndex(index);
    }
  };

  return (
    <section className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-12 lg:pb-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            {eyebrow}
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
          {heading ?? (
            <>
              We Don&apos;t Just Assess the Workforce. We{" "}
              <span className="text-[#008FDB]">Assess the Work</span>.
            </>
          )}
        </h2>

        <div className="mt-4 space-y-3 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
          {description ?? (
            <>
              <p>
                Traditional planning systems frequently focus on availability,
                qualifications, shift lengths and working-hour compliance. These
                are important considerations, but they don&apos;t tell the whole
                story. Two people may work identical hours while undertaking
                activities with very different physical, cognitive and
                safety-critical demands.
              </p>
              <p>
                At HISS, we believe those differences matter. Our approach
                introduces task-based fatigue and competency intelligence into
                resource planning.
                <br />
                We consider the demands and risks of individual activities to
                provide additional information for planning decisions.
              </p>
            </>
          )}
        </div>

        <div className={`mt-10 ${showImage ? "flex flex-col gap-8 lg:flex-row lg:items-start" : ""}`}>
          <div className={`flex ${sideBySideCards ? "flex-col lg:flex-row lg:gap-8" : "flex-col"} gap-5 ${showImage ? "w-full lg:w-1/2" : "w-full"} ${sideBySideCards ? "lg:w-full" : ""}`}>
            {cards.map((card, index) => {
              const isOpen = disableAccordion ? true : openCardIndex === index;
              return (
                <article
                  key={card.eyebrow}
                  className={`relative rounded-[20px] ${card.bg} ${isOpen ? "p-7 sm:p-10" : "p-6 sm:p-8"} ${sideBySideCards ? "w-full lg:w-1/2" : "w-full"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {card.icon && (
                        <Image
                          src={card.icon}
                          alt=""
                          width={48}
                          height={48}
                          className="h-12 w-12 object-contain"
                        />
                      )}
                      {card.iconNode}

                      <p className="text-[15px] font-medium uppercase leading-[24px] tracking-[0.04em] text-[#008FDB]">
                        {card.eyebrow}
                      </p>
                    </div>

                    {!disableAccordion && (
                      <button
                        onClick={() => toggleCard(index)}
                        className="ml-4 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#061426] shadow-sm"
                        aria-label={isOpen ? "Close" : "Open"}
                      >
                        {isOpen ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="mt-6">
                      <h3 className="text-[22px] font-medium leading-[32px] tracking-[0.01em] text-[#061426] sm:text-[24px] sm:leading-[36px]">
                        {card.title}
                      </h3>

                      {card.paragraphs && card.paragraphs.length > 0 && (
                        <div className="mt-4 space-y-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                          {card.paragraphs.map((text) => (
                            <p key={text}>{text}</p>
                          ))}
                        </div>
                      )}

                      {card.bullets && card.bullets.length > 0 && (
                        <ul className="mt-5 space-y-3">
                          {card.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3">
                              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.6] text-[#008FDB]" />
                              <span className="text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {card.objective && (
                        <div className="mt-8">
                          <p className="text-[16px] font-medium leading-[26px] text-[#008FDB]">
                            The objective:
                          </p>
                          <p className="mt-1.5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                            {card.objective}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {showImage && (
            <div className="w-full lg:w-1/2">
              <div className="relative w-full h-full">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={800}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
