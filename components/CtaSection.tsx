import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="contact" className="w-full bg-white p-2 sm:p-4">
      <div className="relative mx-auto min-h-[540px] w-full max-w-[1888px] overflow-hidden rounded-[20px] bg-[#0B1220] text-white sm:min-h-[680px] sm:rounded-[24px] lg:h-[900px]">
        <Image
          src="/images/cta-banner.png"
          alt="Desert highway at sunset"
          fill
          sizes="(max-width: 1888px) 100vw, 1888px"
          className="object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070E1A]/80 via-[#070E1A]/35 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1664px] px-6 pt-16 sm:px-10 sm:pt-24 lg:px-12 lg:pt-32">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 rotate-45 bg-[#35B9FF]"
              aria-hidden="true"
            />
            <span className="h-px w-8 bg-[#35B9FF]" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/90">
              Engineering Evidence
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-white sm:text-4xl lg:text-[48px] lg:leading-[70px]">
            Let&apos;s Build Something{" "}
            <span className="text-[#35B9FF]">Better</span>.
          </h2>

          <p className="mt-4 max-w-[680px] text-[16px] font-normal leading-[28px] tracking-[0.01em] text-white/90">
            Have an operational challenge, a software requirement or an idea
            worth exploring?
            <br />
            We&apos;d like to understand it.
          </p>

          <div className="mt-8">
            <Link
              href="/under-construction"
              className="inline-flex h-[52px] items-center gap-4 rounded-full bg-white pl-6 pr-[5px] text-[16px] font-medium leading-[24px] tracking-normal text-[#061426] transition-transform hover:scale-[1.02]"
            >
              <span>Get in Touch</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]">
                <ArrowUpRight className="h-4 w-4 stroke-[2]" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
