"use client";

import Image from "next/image";

interface YourSolutionSectionProps {
  imageSrc?: string;
  sectionId?: string;
}

export default function YourSolutionSection({
  imageSrc = "/images/HISS-Bespoke-Solutions-Graphic 1 1.svg",
  sectionId = "bespoke-pillars",
}: YourSolutionSectionProps) {
  const handleImageClick = () => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="relative mr-1 h-[10px] w-[34px] shrink-0" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[#008FDB]" />
            <span className="absolute left-[9px] top-1/2 h-px w-[25px] -translate-y-1/2 bg-[#008FDB]" />
          </span>
          <span className="text-[16px] font-[450] uppercase leading-[26px] tracking-[0.15em] text-[#061426]">
            Your Solution
          </span>
        </div>

        <h2 className="mt-4 text-3xl font-[450] leading-[1.2] tracking-[0.01em] text-[#0B1220] sm:text-4xl lg:text-[40px] lg:leading-[60px]">
          Technology That <span className="text-[#008FDB]">Fits</span> Your
          Needs
        </h2>

        <div className="mt-4 max-w-[1100px] space-y-1 text-[15px] font-normal leading-[24px] tracking-[0.01em] text-[#656C75] sm:text-[16px]">
          <p>
            Every organisation has unique requirements. We develop solutions
            that reflect your operational environment, processes and goals.
          </p>
        </div>

        {/* Your Solution Image */}
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={handleImageClick}
            className="relative w-full max-w-[1200px] cursor-pointer border-0 bg-transparent p-0"
            aria-label="Scroll to learn more about our services"
          >
            <Image
              src={imageSrc}
              alt="Your Solution - Bespoke Development, Systems Integration, Digital Transformation, User-Focused Design"
              width={1200}
              height={800}
              className="h-auto w-full object-contain"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
