import type { ReactNode } from "react";
import Image from "next/image";

export interface PlanningPillar {
  eyebrow?: string;
  number?: string;
  title: string;
  description: ReactNode;
  icon?: string;
  iconNode?: ReactNode;
}

interface SmarterPlanningSectionProps {
  eyebrow?: string;
  heading?: ReactNode;
  description?: ReactNode;
  items?: PlanningPillar[];
  bordered?: boolean;
}

const PLANNING_PILLARS: PlanningPillar[] = [
  {
    eyebrow: "Shift Planning",
    title: "Plan Around the Reality of Your Operation.",
    description:
      "Support complex shift patterns, workforce availability and operational requirements within a connected planning environment. Help planners coordinate resources around the work that needs to be delivered.",
    icon: "/images/planning-icons/icon-0/solutions/Frame.png",
  },
  {
    eyebrow: "Workforce Allocation",
    title: "Match Resources to Operational Requirements.",
    description:
      "Bring workforce availability, skills, authorisations and task requirements together. Support resource allocation decisions based on more than availability alone.",
    icon: "/images/planning-icons/icon-1/solutions/Frame.png",
  },
  {
    eyebrow: "Task-Based Risk Intelligence",
    title: "Understand the Demands of the Work.",
    description:
      "Introduce task-specific fatigue and competency assessments into the planning process. Help identify operational demands that may require additional consideration when allocating resources.",
    icon: "/images/planning-icons/icon-2/solutions/Frame.png",
  },
  {
    eyebrow: "Operational Performance",
    title: "Learn from Every Operation.",
    description:
      "Connect operational outcomes, workforce performance and shift information to support continuous improvement. Use insights from previous activities to inform future planning decisions.",
    icon: "/images/planning-icons/icon-3/solutions/Frame.png",
  },
];

export default function SmarterPlanningSection({
  eyebrow = "Smarter Resource Planning",
  heading,
  description,
  items = PLANNING_PILLARS,
  bordered = false,
}: SmarterPlanningSectionProps) {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1442px] px-6 sm:px-10 lg:px-12">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 ${
            bordered
              ? "gap-0 rounded-[20px] border border-[#E5E7EB]"
              : "gap-12 lg:min-h-[1113px] lg:gap-16"
          }`}
        >
          <div
            className={`lg:col-span-5 ${
              bordered ? "border-b border-[#E5E7EB] p-8 sm:p-10 lg:border-b-0 lg:p-12" : ""
            }`}
          >
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-2.5">
                <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                  <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
                </span>
                <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
                  {eyebrow}
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
                {heading ?? (
                  <>
                    Smarter Resource
                    <br />
                    Planning. Built Around
                    <br />
                    Your <span className="text-[#008FDB]">Operation</span>.
                  </>
                )}
              </h2>

              <div className="mt-6 space-y-5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                {description ?? (
                  <>
                    <p>
                      Planning in safety-critical environments involves much
                      more than allocating people to shifts.
                      <br />
                      Organisations must consider workforce availability,
                      competencies, working patterns, operational demands and
                      the risks associated with individual activities.
                    </p>
                    <p>
                      Too often, this information is fragmented across
                      spreadsheets, systems and departments. HISS Intelligent
                      Planning is designed to bring these considerations
                      together.
                    </p>
                    <p>
                      By connecting information about people with information
                      about the work being performed, our approach supports
                      better-informed decisions before work begins.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div
            className={`divide-y divide-[#E5E7EB] border-l-0 lg:col-span-7 lg:border-l lg:border-[#E5E7EB] ${
              bordered ? "" : "lg:pl-14"
            }`}
          >
            {items.map((pillar) => (
              <article
                key={pillar.number ?? pillar.eyebrow ?? pillar.title}
                className={
                  bordered
                    ? "px-8 py-9 sm:px-10 lg:px-12"
                    : "py-9 first:pt-0 last:pb-0"
                }
              >
                {pillar.icon && (
                  <Image
                    src={pillar.icon}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                )}
                {pillar.iconNode}
                {pillar.number && (
                  <p className="text-[28px] font-normal leading-none text-[#CBD5E1] sm:text-[32px]">
                    {pillar.number}
                  </p>
                )}
                {pillar.eyebrow && (
                  <p className="mt-5 text-[14px] font-medium uppercase leading-[22px] tracking-[0.04em] text-[#008FDB]">
                    {pillar.eyebrow}
                  </p>
                )}
                <h3 className="mt-4 text-[20px] font-medium leading-[34px] tracking-[0.01em] text-[#061426]">
                  {pillar.title}
                </h3>
                <div className="mt-2.5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  {pillar.description}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
