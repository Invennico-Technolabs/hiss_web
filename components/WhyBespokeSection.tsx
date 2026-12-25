import Image from "next/image";

interface WhyBespokeSectionProps {
  imageSrc?: string;
  imageAlt?: string;
}

export default function WhyBespokeSection({
  imageSrc = "/images/WHY%20BESPOKE.webp",
  imageAlt = "Why Bespoke",
}: WhyBespokeSectionProps) {
  return (
    <section className="w-full bg-white pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          {/* Left side - Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative w-full overflow-hidden rounded-[20px]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={600}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="w-full lg:w-1/2 lg:pl-12">
            <div className="flex items-center gap-2.5">
              <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
                <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
              </span>
              <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
                Why Bespoke
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[60px]">
              The <span className="text-[#008FDB]">Best Solution</span> Is the One That{" "}
              <span className="text-[#008FDB]">Fits</span>.
            </h2>

            <div className="mt-4 space-y-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75] sm:text-[18px]">
              <p>
                Sometimes an existing software product provides exactly what an
                organisation needs. But complex operations often require something
                different. Processes may be unique. Existing systems may need
                connecting. Operational requirements may not fit standard
                software functionality.
              </p>
              <p>
                HISS helps bridge that gap. We combine software engineering,
                collaborative development and practical operational understanding
                to create technology tailored to the challenges that matter. Our
                focus is not simply on delivering software that functions. It is on
                creating solutions that people find intuitive, useful and effective
                in their everyday work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
