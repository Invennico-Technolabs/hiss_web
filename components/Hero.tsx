import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";

export default function Hero() {
  return (
    <section className="w-full bg-white p-2 sm:p-4">
      <div className="relative mx-auto flex min-h-[640px] w-full max-w-[1888px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#0B1220] text-white sm:rounded-[24px] lg:h-[calc(100vh-32px)] lg:min-h-[680px] lg:max-h-[1048px]">
        <Image
          src="/images/hero-banner.webp"
          alt="HISS industrial operations aerial view"
          fill
          priority
          sizes="(max-width: 1888px) 100vw, 1888px"
          className="object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070E1A]/80 via-transparent to-[#070E1A]/90"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Header />
        </div>

        <div className="relative z-10 px-5 pb-10 pt-16 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16 xl:px-20 xl:pb-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="w-full max-w-[710px]">
              <h1 className="text-3xl font-medium leading-[1.2] tracking-[0.01em] text-white sm:text-5xl lg:text-[48px] lg:leading-[1.25] xl:text-[56px] xl:leading-[84px]">
                We Think Differently.
                <br />
                We Act Accordingly.
              </h1>

              <p className="mt-5 flex min-h-[29px] w-full flex-wrap items-center gap-x-4 gap-y-2 text-[16px] font-[450] leading-none tracking-[0.02em] text-[#35B9FF] sm:text-[18px] lg:text-[20px]">
                <span>Intelligent Software</span>
                <span
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-white"
                  aria-hidden="true"
                />
                <span>Intuitive Design</span>
                <span
                  className="inline-block h-1.5 w-1.5 rotate-45 bg-white"
                  aria-hidden="true"
                />
                <span>Meaningful Outcomes</span>
              </p>
            </div>

            <div className="w-full max-w-[710px]">
              <p className="text-[16px] font-normal leading-[28px] tracking-[0.02em] text-white sm:text-[18px] lg:text-[20px] lg:leading-[34px]">
                We create intelligent, adaptable software solutions that help
                organisations plan smarter, understand performance and solve
                complex operational challenges. Built around your people.
                Designed for your environment.
              </p>

              <div className="mt-7 flex min-h-[56px] w-fit max-w-full flex-wrap items-center gap-6 sm:gap-9">
                <Link
                  href="/under-construction"
                  className="inline-flex h-[56px] items-center gap-4 rounded-full border border-white/60 bg-white/5 pl-7 pr-[6px] text-[18px] font-medium leading-[26px] tracking-normal text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
                >
                  <span>Explore Our Products</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-white">
                    <ArrowUpRight className="h-5 w-5 stroke-[1.75]" />
                  </span>
                </Link>

                <Link
                  href="/under-construction"
                  className="inline-flex items-center gap-2.5 text-[18px] font-medium leading-[26px] tracking-normal text-white transition-colors hover:text-[#35B9FF]"
                >
                  <span>Talk to HISS</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
