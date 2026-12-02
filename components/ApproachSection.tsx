import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ApproachSection() {
  return (
    <section id="about" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1664px] flex-col gap-10 px-6 sm:px-10 lg:min-h-[720px] lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div className="w-full max-w-[900px] flex-1">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 rotate-45 bg-[#008FDB]"
              aria-hidden="true"
            />
            <span className="h-px w-8 bg-[#008FDB]" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111827]">
              Our Approach
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[44px] lg:leading-[64px] xl:text-[48px] xl:leading-[76px]">
            Built Around Your World. Designed for{" "}
            <br className="hidden xl:block" />
            <span className="text-[#008FDB]">Your People</span>.
          </h2>

          <p className="mt-6 max-w-[850px] text-[16px] font-normal leading-[28px] tracking-[0.02em] text-[#101D2D] sm:text-[18px] lg:text-[20px] lg:leading-[34px]">
            We believe the best technology starts with understanding the people
            who use it.
            <br />
            Great software should be intuitive, practical and designed around
            the realities of everyday work.
            <br />
            Our approach combines operational understanding, collaborative
            development and user-centred design to create solutions that work in
            practice.
            <br />
            We don&apos;t believe businesses should have to change to
            accommodate generic software.
          </p>

          <p className="mt-6 text-[18px] font-medium leading-[30px] tracking-[0.01em] text-[#008FDB] sm:text-[20px]">
            We believe software should adapt to you.
          </p>

          <div className="mt-8">
            <Link
              href="/under-construction"
              className="inline-flex h-[56px] items-center gap-4 rounded-full border border-[#061426]/70 bg-white pl-7 pr-[6px] text-[18px] font-medium leading-[26px] tracking-normal text-[#061426] transition-colors hover:border-[#061426]"
            >
              <span>Discover Our Approach</span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]">
                <ArrowUpRight className="h-5 w-5 stroke-[1.75]" />
              </span>
            </Link>
          </div>
        </div>

        <div className="relative h-[400px] w-full shrink-0 overflow-hidden rounded-[20px] sm:h-[520px] sm:rounded-[24px] lg:h-[720px] lg:w-[691px]">
          <Image
            src="/images/approach-building.png"
            alt="HISS building facade"
            fill
            sizes="(max-width: 1024px) 100vw, 691px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
