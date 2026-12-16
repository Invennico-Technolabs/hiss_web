import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Module {
  title: string;
  description: string;
  color: string;
  iconSrc: string;
  href: string;
}

const modules: Module[] = [
  {
    title: "Fatigue Management",
    description:
      "Task-based fatigue intelligence that considers working patterns, assumed rest and the demands of individual operational activities.",
    color: "bg-[#10B981]",
    iconSrc: "/images/planning-modules/fatigue-management.svg",
    href: "/fatigue-page",
  },
  {
    title: "Competency Management",
    description:
      "Connect workforce skills and authorisations with the competency demands and risks associated with individual tasks.",
    color: "bg-[#7651D5]",
    iconSrc: "/images/planning-modules/competency-management.svg",
    href: "/solutions/intelligent-planning/competency-management",
  },
  {
    title: "Performance",
    description:
      "Bring workforce and operational performance information together to identify trends, support learning and improve planning decisions.",
    color: "bg-[#D6C52B]",
    iconSrc: "/images/planning-modules/performance.svg",
    href: "/solutions/intelligent-planning/performance",
  },
  {
    title: "Shift Reporting",
    description:
      "Digitise shift activities, capture operational outcomes and improve visibility across teams and operations.",
    color: "bg-[#061426]",
    iconSrc: "/images/planning-modules/shift-reporting.svg",
    href: "/solutions/intelligent-planning/shift-reporting",
  },
];

interface FatiguePlanningModulesSectionProps {
  currentModule?: string;
}

function SectionLabel() {
  return (
    <p className="flex items-center gap-2 text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
      <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
        <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
        <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
      </span>
      Intelligent Planning Modules
    </p>
  );
}

export default function FatiguePlanningModulesSection({
  currentModule = "Fatigue Management",
}: FatiguePlanningModulesSectionProps) {
  return (
    <section className="w-full bg-white px-6 py-12 sm:px-10 lg:px-6 lg:py-14">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionLabel />
        <h2 className="mt-5 text-[32px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-[40px] sm:leading-[1.35]">
          Part of a <span className="text-[#008FDB]">Connected</span> Platform.
        </h2>
        <p className="mt-4 text-[14px] leading-[22px] text-[#656C75]">
          Select the capabilities that matter to your organisation and expand as your requirements develop.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {modules.map((module) => {
            const isCurrent = module.title === currentModule;
            return (
              <article
                key={module.title}
                className={`flex min-h-[332px] flex-col rounded-[18px] p-7 sm:p-8 ${
                  isCurrent
                    ? "bg-[#F7F7F8]"
                    : "border border-[#EAECF0] bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-14 w-14 items-center justify-center text-white ${module.color}`} style={{ clipPath: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)" }}>
                    <Image src={module.iconSrc} alt="" width={28} height={28} aria-hidden="true" />
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7FE] px-3 py-1 text-[11px] font-medium text-[#008FDB]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#008FDB]" aria-hidden="true" />
                      You are here
                    </span>
                  )}
                </div>

                <h3 className="mt-7 text-[18px] font-medium leading-[28px] tracking-[0.01em] text-[#061426]">
                  {module.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[22px] text-[#656C75]">
                  {module.description}
                </p>

                {!isCurrent && (
                  <Link
                    href={module.href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-medium text-[#008FDB] hover:text-[#0078B8]"
                  >
                    More Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
