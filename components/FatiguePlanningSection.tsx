import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FatiguePlanningSection() {
  return (
    <section className="w-full bg-white px-3 py-3 sm:px-4">
      <div className="mx-auto flex min-h-[560px] w-full max-w-[1888px] items-center rounded-[20px] bg-[#EDF2F5] px-6 py-14 sm:px-10 lg:min-h-[724px] lg:rounded-[24px] lg:px-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1564px] items-center gap-10 text-left lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 xl:ml-auto xl:mr-0 xl:grid-cols-[566.66px_917px] xl:gap-20">
          <div className="max-w-[440px] text-left xl:max-w-[566.66px]">
            <p className="flex items-center gap-2 text-[13px] font-[450] uppercase leading-[22px] tracking-[0.12em] text-[#061426]">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              Part of Intelligent Planning
            </p>

            <h2 className="mt-5 text-[30px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-[40px] sm:leading-[1.35]">
              Bringing Task Demand Into <span className="text-[#008FDB]">Resource Planning.</span>
            </h2>

            <p className="mt-4 text-[14px] leading-[24px] text-[#656C75]">
              Our Fatigue Impact Index is designed to bring task demand into the resource planning process.
            </p>
            <p className="mt-2 text-[14px] leading-[24px] text-[#656C75]">
              Working within HISS Intelligent Planning, fatigue intelligence sits alongside competency, performance and shift planning information, supporting better-informed decisions before work begins.
            </p>

            <div className="mt-4">
              <p className="text-[16px] leading-6 text-[#008FDB]">The objective:</p>
              <p className="mt-1 text-[14px] leading-[24px] text-[#656C75]">
                Better-informed scheduling, task allocation and fatigue risk management.
              </p>
            </div>

            <Link
              href="/solutions/intelligent-planning"
              className="mt-6 inline-flex h-[52px] items-center gap-5 rounded-full border border-[#061426] py-1 pl-5 pr-1 text-[14px] font-medium text-[#061426] transition-colors hover:border-[#008FDB]"
            >
              <span>Explore Intelligent Planning</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#35B9FF]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </div>

          <Image
            src="/images/fatigue-planning-diagram.png"
            alt="Working patterns, timing, assumed rest and task assessments feed the Fatigue Impact Index, which informs shift planning, task allocation and fatigue risk controls in HISS Intelligent Planning"
            width={917}
            height={518}
            className="h-auto w-full rounded-[20px] object-contain xl:w-[917px] xl:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
