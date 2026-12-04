import Image from "next/image";

const PLANNING_PILLARS = [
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

export default function SmarterPlanningSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1442px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:min-h-[1113px] lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-2 w-2 rotate-45 bg-[#008FDB]"
                  aria-hidden="true"
                />
                <span className="h-px w-8 bg-[#008FDB]" aria-hidden="true" />
                <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
                  Smarter Resource Planning
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[64px]">
                Smarter Resource
                <br />
                Planning. Built Around
                <br />
                Your <span className="text-[#008FDB]">Operation</span>.
              </h2>

              <div className="mt-6 space-y-5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                <p>
                  Planning in safety-critical environments involves much more
                  than allocating people to shifts.
                  <br />
                  Organisations must consider workforce availability,
                  competencies, working patterns, operational demands and the
                  risks associated with individual activities.
                </p>
                <p>
                  Too often, this information is fragmented across spreadsheets,
                  systems and departments. HISS Intelligent Planning is designed
                  to bring these considerations together.
                </p>
                <p>
                  By connecting information about people with information about
                  the work being performed, our approach supports
                  better-informed decisions before work begins.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#E5E7EB] border-l-0 lg:col-span-7 lg:border-l lg:border-[#E5E7EB] lg:pl-14">
            {PLANNING_PILLARS.map((pillar) => (
              <article key={pillar.eyebrow} className="py-9 first:pt-0 last:pb-0">
                <Image
                  src={pillar.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
                <p className="mt-5 text-[14px] font-medium uppercase leading-[22px] tracking-[0.04em] text-[#008FDB]">
                  {pillar.eyebrow}
                </p>
                <h3 className="mt-2 text-[20px] font-medium leading-[34px] tracking-[0.01em] text-[#061426]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
