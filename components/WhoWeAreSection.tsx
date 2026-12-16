import Image from "next/image";

export default function WhoWeAreSection() {
  return (
    <section
      id="about-overview"
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#061426] sm:text-[13px]">
            Who We Are
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#061426] sm:text-4xl lg:text-[40px] lg:leading-[56px]">
            We believe the best software begins with
            <br className="hidden sm:inline" /> understanding the{" "}
            <span className="text-[#008FDB]">people who use it</span>.
          </h2>

          <p className="w-full text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px] lg:max-w-[460px] lg:pb-1">
            Too often, organisations are expected to adapt their operations to
            fit the limitations of generic systems.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="relative h-[360px] w-full overflow-hidden rounded-[20px] sm:h-[440px] lg:col-span-5 lg:h-[520px]">
            <Image
              src="/images/about-who-we-are.webp"
              alt="HISS team collaborating around a table"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:gap-10">
            <div>
              <h3 className="text-[18px] font-medium leading-[28px] tracking-[0.01em] text-[#008FDB]">
                We take a different approach.
              </h3>
              <p className="mt-4 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                We work closely with clients to understand their people,
                processes, challenges and objectives before developing solutions
                that fit their environment.
              </p>
            </div>

            <div className="sm:border-l sm:border-[#E5E7EB] sm:pl-8 lg:pl-10">
              <p className="text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                Our experience in complex operational and safety-critical
                environments has shaped the way we think about technology.
              </p>
              <p className="mt-4 text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
                We understand that effective solutions must account for people,
                operational realities and the demands of the work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
