interface PillarItem {
  subtitle: string;
  title: string;
  description: string;
}

interface BespokePillarsSectionProps {
  items?: PillarItem[];
  sectionId?: string;
}

const DEFAULT_ITEMS: PillarItem[] = [
  {
    subtitle: "BESPOKE SOFTWARE DEVELOPMENT",
    title: "Applications Designed Around Your Requirements.",
    description:
      "We design and develop applications and software platforms that address the specific needs of your organisation. From operational tools and management systems to complete digital platforms, our focus is on usability, practicality and performance.",
  },
  {
    subtitle: "SYSTEMS INTEGRATION",
    title: "Make Your Existing Technology Work Together.",
    description:
      "Many organisations rely on multiple software systems that do not communicate effectively. We develop integrations and connected solutions that help information move between applications, departments and operational activities.",
  },
  {
    subtitle: "DIGITAL TRANSFORMATION",
    title: "Better Processes Through Better Technology.",
    description:
      "We work with clients to identify disconnected systems, manual processes and operational inefficiencies. We then design practical technology solutions to simplify work and improve visibility.",
  },
  {
    subtitle: "USER-FOCUSED SOFTWARE DESIGN",
    title: "Technology That Works for the People Using It.",
    description:
      "We believe software should make work easier, not more complicated. User experience is central to how we design and develop our solutions. We work to understand the user's tasks, responsibilities, working environment and operational constraints before determining how the software should function. Our objective is to create intuitive systems that people can use confidently, efficiently and effectively.",
  },
];

export default function BespokePillarsSection({
  items = DEFAULT_ITEMS,
  sectionId = "bespoke-pillars",
}: BespokePillarsSectionProps) {
  return (
    <section id={sectionId} className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            What We Do
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[60px]">
          Bespoke <span className="text-[#008FDB]">Technology</span>. Practical{" "}
          <span className="text-[#008FDB]">Outcomes</span>.
        </h2>

        <div className="mt-4 max-w-[1100px] space-y-1 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
          <p>
            We help organisations solve challenges where existing software does
            not provide the right fit.
          </p>
          <p>
            Whether developing a new application, integrating existing systems
            or improving a business process, our focus is on creating solutions
            that are useful, intuitive and effective.
          </p>
        </div>

        {/* 2x2 Grid of Numbered Sections */}
        <div className="mt-16 hidden sm:block">
          <div className="grid grid-cols-2 gap-0">
            {items.map((item, index) => {
              const isLastRow = index >= 2;
              const isLastCol = index % 2 === 1;
              return (
                <div
                  key={item.subtitle}
                  className={`flex flex-col p-8 ${
                    !isLastRow ? "border-b border-[#E5E7EB]" : ""
                  } ${!isLastCol ? "border-r border-[#E5E7EB]" : ""}`}
                >
                  <p className="text-[40px] font-normal leading-none text-[#9CA3AF] sm:text-[48px]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-[14px] font-medium uppercase leading-[20px] tracking-[0.04em] text-[#008FDB]">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-[20px] font-medium leading-[30px] tracking-[0.01em] text-[#061426] sm:text-[22px] sm:leading-[34px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile fallback - single column */}
        <div className="mt-16 sm:hidden">
          {items.map((item, index) => (
            <div
              key={item.subtitle}
              className={`flex flex-col p-8 ${
                index !== items.length - 1 ? "border-b border-[#E5E7EB]" : ""
              }`}
            >
              <p className="text-[40px] font-normal leading-none text-[#9CA3AF]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 text-[14px] font-medium uppercase leading-[20px] tracking-[0.04em] text-[#008FDB]">
                {item.subtitle}
              </p>
              <h3 className="mt-2 text-[20px] font-medium leading-[30px] tracking-[0.01em] text-[#061426]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
