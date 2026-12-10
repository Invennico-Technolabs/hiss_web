import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import PillButton from "@/components/PillButton";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import FatigueCapabilitiesSection from "@/components/FatigueCapabilitiesSection";
import FatiguePlanningSection from "@/components/FatiguePlanningSection";
import FatigueDecisionSupportSection from "@/components/FatigueDecisionSupportSection";
import FatiguePlanningModulesSection from "@/components/FatiguePlanningModulesSection";

export default function FatiguePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" activeItem="Products" />

      <section className="w-full bg-white px-2 pb-2 sm:px-4 sm:pb-4">
        <div className="mx-auto flex min-h-[540px] w-full max-w-[1888px] items-center rounded-[20px] border border-[#E5E7EB]/60 bg-[#F8FAFC] sm:rounded-[24px] lg:h-[calc(100vh-108px)] lg:min-h-[560px] lg:max-h-[880px]">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-10 px-6 py-14 sm:px-10 lg:flex-row lg:gap-12 lg:px-12">
            <div className="w-full lg:max-w-[680px]">
              <p className="text-[13px] font-medium uppercase leading-[22px] tracking-[0.12em] text-[#008FDB] sm:text-[14px]">
                FATIGUE MANAGEMENT
              </p>

              <h1 className="mt-3 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[46px] lg:leading-[60px]">
                Beyond Working <span className="text-[#008FDB]">Hours</span>.
                <br />
                Understand the <span className="text-[#008FDB]">Demands</span>{" "}
                of the Work.
              </h1>

              <p className="mt-4 max-w-[560px] text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                Task-based fatigue intelligence that considers working patterns,
                assumed rest and the demands of individual operational
                activities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
                <PillButton
                  href="/solutions/intelligent-planning"
                  label="Explore the Platform"
                  className="h-[52px] gap-4 rounded-full border border-[#061426]/60 bg-white pl-6 pr-[5px] text-[16px] font-medium leading-[24px] tracking-normal text-[#061426] transition-colors hover:border-[#061426]"
                  circleClassName="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]"
                  iconClassName="h-4 w-4 stroke-[2]"
                />

                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2.5 text-[16px] font-medium leading-[24px] tracking-normal text-[#061426] transition-colors hover:text-[#008FDB]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="w-full max-w-[540px] lg:w-[520px] lg:shrink-0">
              <Image
                src="/images/fatigue-hero-card.png"
                alt="Fatigue Impact Index card"
                width={640}
                height={440}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="border-b border-[#E9EBEF] pb-8 sm:pb-10">
            <p className="flex items-center gap-2 text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              The Challenge
            </p>
            <h2 className="mt-5 text-[32px] font-[450] leading-[1.35] tracking-[0.01em] text-[#061426] sm:text-[40px] sm:leading-[64px]">
              Fatigue Risk Is More Than the <span className="text-[#008FDB]">Hours Worked.</span>
            </h2>
            <p className="mt-4 max-w-[1380px] text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
              Fatigue risk in safety-critical operations involves more than the number of hours someone has worked. Working patterns, timing, assumed rest and the demands of different activities all contribute to understanding fatigue-related risk. HISS combines biomathematical fatigue modelling principles with task-based assessments to introduce a more contextual approach to fatigue intelligence.
              Our Fatigue Impact Index is designed to bring task demand into the resource planning process.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { number: "01", title: "Working Patterns.", description: "How shifts are sequenced across a roster — consecutive nights, quick returns and rotations — shapes fatigue exposure over time." },
              { number: "02", title: "Timing Matters.", description: "When work takes place across the day and night is part of the picture — the same activity at 03:00 is not the same as at 15:00." },
              { number: "03", title: "Assumed Rest.", description: "Rest opportunity is considered from the schedule. HISS uses assumed rest — it does not monitor actual sleep." },
              { number: "04", title: "Task Demands.", description: "Two people may work identical hours while undertaking activities with very different physical, cognitive and safety-critical demands." },
            ].map((item) => (
              <article key={item.number} className="border-b border-[#E9EBEF] px-6 py-7 first:pl-0 sm:border-r sm:px-7 lg:border-b-0 lg:py-8 lg:last:border-r-0">
                <p className="text-[26px] font-semibold leading-8 text-[#D3D6DA]">{item.number}</p>
                <h3 className="mt-4 text-[18px] font-medium leading-[34px] tracking-[0.01em] text-[#061426] sm:text-[20px]">{item.title}</h3>
                <p className="mt-2.5 max-w-[280px] text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FatigueCapabilitiesSection />

      <FatiguePlanningSection />

      <FatigueDecisionSupportSection />

      <FatiguePlanningModulesSection />

      <CtaSection />
      <Footer />
    </div>
  );
}
