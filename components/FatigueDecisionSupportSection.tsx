import Image from "next/image";
import { Check, CircleMinus, CircleCheck } from "lucide-react";

const uses = [
  "Working patterns and timing",
  "Assumed rest",
  "Task-based risk information",
];

const limits = [
  "Monitor actual sleep",
  "Replace individual fitness-for-duty assessments",
];

function SectionLabel() {
  return (
    <p className="flex items-center gap-2 text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
      <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
        <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
        <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
      </span>
      Decision Support
    </p>
  );
}

export default function FatigueDecisionSupportSection() {
  return (
    <section className="w-full bg-white px-6 py-12 sm:px-10 lg:px-6 lg:py-14">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionLabel />
        <h2 className="mt-5 text-[32px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-[40px] sm:leading-[1.35]">
          Clear About What the <span className="text-[#008FDB]">System Does.</span>
        </h2>
        <p className="mt-4 max-w-[850px] text-[14px] leading-[22px] text-[#656C75]">
          Fatigue Management is designed to inform planning decisions. The system uses assumed rest and task-based risk information. It does not monitor actual sleep or replace individual fitness-for-duty assessments.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-3">
          <article className="flex min-h-[440px] flex-col rounded-[18px] bg-[#F7F7F8] p-7 sm:p-9 lg:min-h-[500px] lg:p-10">
            <CircleCheck className="h-10 w-10 fill-[#10B981] text-white stroke-[1.8]" aria-hidden="true" />
            <div className="mt-auto">
              <h3 className="text-[24px] font-medium leading-[38px] tracking-[0.01em] text-[#061426]">What It Uses</h3>
              <ul className="mt-3 space-y-3">
                {uses.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[15px] leading-[26px] tracking-[0.01em] text-[#061426] sm:text-[16px]">
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <div className="relative min-h-[440px] overflow-hidden rounded-[18px] sm:col-span-2 lg:col-span-1 lg:min-h-[500px]">
            <Image
              src="/images/fatigue-decision-support-30.png"
              alt="Fatigue Impact Index illustration showing task demand and fatigue impact across two shifts"
              fill
              className="object-cover object-center"
              sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
            />
          </div>

          <article className="flex min-h-[440px] flex-col rounded-[18px] bg-[#F7F7F8] p-7 sm:p-9 lg:min-h-[500px] lg:p-10">
            <CircleMinus className="h-10 w-10 rounded-xl bg-[#ECEFF2] p-1.5 text-[#CBD2DA]" aria-hidden="true" />
            <div className="mt-auto">
              <h3 className="text-[24px] font-medium leading-[38px] tracking-[0.01em] text-[#061426]">What It Does Not Do</h3>
              <ul className="mt-3 space-y-3">
                {limits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[26px] tracking-[0.01em] text-[#061426] sm:text-[16px]">
                    <CircleMinus className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#CBD2DA]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
