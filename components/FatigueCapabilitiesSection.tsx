import Image from "next/image";

const capabilities = [
  { number: "01", title: "Biomathematical Modelling" },
  { number: "02", title: "Task-Based Fatigue Assessment" },
  {
    number: "03",
    title: "Fatigue Impact Index",
    description:
      "Introduce task-specific fatigue impact considerations into resource planning.",
  },
  { number: "04", title: "Planning Risk Visibility" },
];

export default function FatigueCapabilitiesSection() {
  return (
    <section className="w-full bg-white px-6 py-10 sm:px-10 lg:px-0 lg:py-[34px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <div>
          <p className="flex items-center gap-2 text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
              <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
            </span>
            Key Capabilities
          </p>
          <h2 className="mt-5 text-[32px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-[40px] sm:leading-[64px]">
            Four Capabilities. <span className="text-[#008FDB]">One Planning View.</span>
          </h2>
          <p className="mt-4 max-w-[1380px] text-[13px] font-normal leading-[20px] tracking-[0.01em] text-[#656C75] sm:text-[14px]">
            HISS combines biomathematical fatigue modelling principles with task-based assessments to introduce a more contextual approach to fatigue intelligence.
          </p>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:mt-[34px] lg:grid-cols-[57.78%_minmax(0,1fr)] lg:items-start lg:gap-[5.56%]">
          <div className="relative aspect-[832/597] overflow-hidden rounded-[18px] bg-[#F7F7F8]">
            <Image
              src="/images/fatigue-capabilities.png"
              alt="Illustration of the Fatigue Impact Index comparing hours worked, task demand and fatigue impact across two shifts"
              width={833}
              height={564}
              className="absolute left-1/2 top-1/2 h-[83.4556%] w-[85.738%] max-w-none -translate-x-1/2 -translate-y-1/2 object-fill"
            />
          </div>

          <div className="flex flex-col gap-2 lg:min-h-[428px] lg:justify-between lg:pt-1">
            {capabilities.map((capability) => {
              const active = capability.number === "03";

              return (
                <article
                  key={capability.number}
                  className={`flex gap-4 rounded-xl px-5 py-4 sm:gap-5 sm:px-6 ${
                    active ? "bg-[#F7F7F8] sm:py-5 lg:-ml-[18px] lg:w-[calc(100%+18px)] lg:px-6 lg:py-5" : "items-center"
                  }`}
                >
                  <span className="shrink-0 text-[18px] font-medium leading-7 text-[#008FDB]">{capability.number}</span>
                  <div>
                    <h3 className={`text-[20px] font-medium leading-[34px] tracking-[0.01em] ${active ? "text-[#061426]" : "text-[#656C75]"}`}>
                      {capability.title}
                    </h3>
                    {capability.description && (
                      <p className="mt-2 text-[15px] leading-[24px] text-[#656C75]">
                        {capability.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
