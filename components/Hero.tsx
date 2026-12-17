import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import PillButton from "@/components/PillButton";

interface HeroProps {
  showHeader?: boolean;
  activeHeaderItem?: string;
  backgroundImage?: string;
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: string;
  showTagline?: boolean;
  description?: string;
  showActions?: boolean;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  scrollDownHref?: string;
  heightClass?: string;
  layout?: "split" | "stacked";
}

export default function Hero({
  showHeader = true,
  activeHeaderItem,
  backgroundImage = "/images/hero-banner.webp",
  eyebrow,
  title,
  subtitle,
  showTagline = true,
  description = "We create intelligent, adaptable software solutions that help organisations plan smarter, understand performance and solve complex operational challenges. Built around your people. Designed for your environment.",
  showActions = true,
  primaryCtaLabel = "Explore Our Products",
  primaryCtaHref = "/#products",
  secondaryCtaLabel,
  secondaryCtaHref = "/contact-us",
  scrollDownHref,
  heightClass = "lg:h-[calc(100vh-32px)] lg:min-h-[680px] lg:max-h-[1048px]",
  layout = "split",
}: HeroProps) {
  const actionsBlock = (
    <div className="mt-7 flex min-h-[56px] w-fit max-w-full flex-col gap-4 sm:flex-row sm:items-center sm:gap-9">
      <PillButton
        href={primaryCtaHref}
        label={primaryCtaLabel}
        className="h-[56px] gap-4 rounded-full border border-white/60 bg-white/5 pl-7 pr-[6px] text-[18px] font-medium leading-[26px] tracking-normal text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
        circleClassName="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#35B9FF] text-white"
        iconClassName="h-5 w-5 stroke-[1.75]"
      />

      {secondaryCtaLabel && secondaryCtaHref && (
        <Link
          href={secondaryCtaHref}
          className="inline-flex items-center gap-2.5 text-[18px] font-medium leading-[26px] tracking-normal text-white transition-colors hover:text-[#35B9FF] ml-4"
        >
          <span>{secondaryCtaLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );

  return (
    <section
      className={`w-full bg-white ${
        showHeader ? "p-2 sm:p-4" : "px-2 pb-2 sm:px-4 sm:pb-4"
      }`}
    >
      <div
        className={`relative mx-auto flex min-h-[400px] w-full max-w-[1888px] flex-col justify-between overflow-hidden rounded-[20px] bg-[#0B1220] text-white sm:min-h-[640px] sm:rounded-[24px] ${heightClass}`}
      >
        <Image
          src={backgroundImage}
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

        <div className="relative z-20">
          {showHeader ? <Header activeItem={activeHeaderItem} /> : null}
        </div>

        <div className="relative z-10 px-5 ml-[-10px] pb-10 pt-16 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16 xl:px-20 xl:pb-20">
          {layout === "stacked" ? (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
              <div className="w-full max-w-[780px]">
                {eyebrow && (
                  <p className="mb-3 text-[16px] font-[450] uppercase leading-[28px] tracking-[0.02em] text-[#35B9FF] sm:text-[18px] lg:text-[20px] lg:leading-[32px]">
                    {eyebrow}
                  </p>
                )}

                <h1 className="text-3xl font-medium leading-[1.2] tracking-[0.01em] text-white sm:text-4xl lg:text-[44px] lg:leading-[70px]">
                  {title ?? (
                    <>
                      We Think Differently.
                      <br />
                      We Act Accordingly.
                    </>
                  )}
                </h1>

                {subtitle && (
                  <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-white/90 sm:text-[18px]">
                    {subtitle}
                  </p>
                )}

                {showActions && actionsBlock}
              </div>

              {scrollDownHref && (
                <Link
                  href={scrollDownHref}
                  className="inline-flex w-fit items-center gap-2 text-[15px] font-medium text-white/90 transition-colors hover:text-[#35B9FF]"
                >
                  <span>Scroll Down</span>
                  <ArrowDown className="h-4 w-4" />
                </Link>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="w-full max-w-[710px]">
                {eyebrow && (
                  <p className="mb-4 text-[14px] font-medium uppercase leading-[22px] tracking-[0.08em] text-[#35B9FF]">
                    {eyebrow}
                  </p>
                )}

                <h1 className="text-3xl font-medium leading-[1.2] tracking-[0.01em] text-white sm:text-5xl lg:text-[48px] lg:leading-[1.25] xl:text-[56px] xl:leading-[84px]">
                  {title ?? (
                    <>
                      We Think Differently.
                      <br />
                      We Act Accordingly.
                    </>
                  )}
                </h1>

                {showTagline && (
                  <>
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
                    <p className="mt-4 text-[16px] font-medium leading-[26px] tracking-[0.01em] text-white/90 sm:text-[18px] lg:text-[20px] lg:leading-[30px]">
                      We solve complex operational challenges with software that adapts to your organisation.
                    </p>
                  </>
                )}
              </div>

              <div className="w-full max-w-[710px]">
                {description && (
                  <p className="text-[16px] font-normal leading-[28px] tracking-[0.02em] text-white sm:text-[18px] lg:text-[20px] lg:leading-[34px]">
                    {description}
                  </p>
                )}

                {actionsBlock}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
