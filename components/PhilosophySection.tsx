import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PHILOSOPHY_SOLUTIONS = [
  {
    label: "Intelligent Planning",
    icon: "/images/intelligent-planning-icon.svg",
    href: "/solutions/intelligent-planning",
  },
  {
    label: "Bespoke Solutions",
    icon: "/images/bespoke-solutions-icon.svg",
    href: "/solutions/bespoke-solutions",
  },
  {
    label: "Asset Intelligence",
    icon: "/images/asset-intelligence-icon.png",
    href: "/solutions/asset-intelligence",
  },
];

export default function PhilosophySection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1196px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
              <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#061426] sm:text-[13px]">
              Our Philosophy
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[48px] lg:leading-[64px]">
            We Don&apos;t Make You Fit the System.
            <br />
            We Make the <span className="text-[#008FDB]">System Fit You</span>.
          </h2>

          <p className="mt-5 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[18px]">
            Explore Our Solutions
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] sm:mt-16 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PHILOSOPHY_SOLUTIONS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center justify-between gap-4 px-4 py-7 transition-colors hover:bg-[#F8FAFC] sm:px-6 md:px-8"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span className="text-[17px] font-medium leading-[24px] tracking-[0.01em] text-[#061426] sm:text-[18px]">
                  {item.label}
                </span>
              </div>

              <ArrowRight className="h-5 w-5 shrink-0 text-[#008FDB] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
