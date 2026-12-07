import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface InfoRequestBannerProps {
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function InfoRequestBanner({
  eyebrow = "Engineering Evidence",
  ctaLabel = "Request More Information",
  ctaHref = "/under-construction?page=Contact",
}: InfoRequestBannerProps) {
  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1664px] px-6 sm:px-10 lg:px-12">
        <div className="relative flex min-h-[360px] w-full flex-col justify-center overflow-hidden rounded-[20px] bg-[#F5F6F7] px-8 py-12 sm:min-h-[440px] sm:px-12 sm:py-16 lg:h-[534px] lg:px-20">
          <svg
            viewBox="0 0 900 534"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto select-none"
            aria-hidden="true"
          >
            <path
              d="M360 534L650 244V324L890 84V534H360Z"
              fill="#ECEEEF"
            />
            <path
              d="M520 534L900 154V534H520Z"
              fill="#E7EAED"
              fillOpacity="0.65"
            />
          </svg>

          <div className="relative z-10 max-w-[680px]">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-2 w-2 rotate-45 bg-[#008FDB]"
                aria-hidden="true"
              />
              <span className="h-px w-8 bg-[#008FDB]" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#008FDB] sm:text-[13px]">
                {eyebrow}
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[48px] lg:leading-[62px]">
              More detailed information is
              <br />
              available upon request.
            </h2>

            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex h-[52px] w-fit items-center gap-4 rounded-full border border-[#061426]/60 bg-transparent pl-6 pr-[5px] text-[15px] font-medium leading-[24px] tracking-normal text-[#061426] transition-colors hover:border-[#061426] sm:text-[16px]"
              >
                <span>{ctaLabel}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-[#061426]">
                  <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
