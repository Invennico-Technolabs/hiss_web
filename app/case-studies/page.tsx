import Image from "next/image";
import Header from "@/components/Header";
import CaseStudiesSection, {
  type CaseStudy,
} from "@/components/CaseStudiesSection";
import InfoRequestBanner from "@/components/InfoRequestBanner";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const CASE_STUDY_EXAMPLES: CaseStudy[] = [
  {
    title: "Machine Performance Intelligence",
    image: "/images/case-studies-hero/img-1.png",
    alt: "Machine Performance Intelligence case study",
    cardBg: "bg-[#E8EEF4]",
    imageFirst: true,
    tags: ["DIGITAL TRANSFORMATION", "SMART INFRASTRUCTURE"],
  },
  {
    title: "Smart Mapping & Operational Visibility",
    image: "/images/case-studies-hero/img-3-clean.png",
    alt: "Smart Mapping & Operational Visibility case study",
    cardBg: "bg-[#F7ECF2]",
    imageFirst: false,
    tags: ["DIGITAL TRANSFORMATION", "MAPPING"],
  },
  {
    title: "Environmental Intelligence & Sand Mitigation",
    image: "/images/case-studies-hero/img-2.png",
    alt: "Environmental Intelligence & Sand Mitigation case study",
    cardBg: "bg-[#F3F0DF]",
    imageFirst: true,
    tags: ["ASSET INTELLIGENCE", "PREDICTIVE SOLUTIONS"],
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" activeItem="Case Studies" />

      <section className="w-full bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto flex w-full max-w-[1664px] flex-col items-center gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
          <div className="w-full lg:max-w-[660px]">
            <p className="text-[14px] font-[450] uppercase leading-[22px] tracking-[0.12em] text-[#008FDB] sm:text-[16px]">
              CASE STUDIES
            </p>

            <h1 className="mt-3 text-4xl font-[450] leading-[1.15] tracking-[0.01em] text-[#061426] sm:text-5xl lg:text-[56px] lg:leading-[68px]">
              <span className="text-[#008FDB]">Innovation</span> in Practice.
            </h1>

            <p className="mt-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#008FDB] sm:text-[18px]">
              Real Challenges. Intelligent Thinking. Practical Solutions.
            </p>

            <p className="mt-4 max-w-[540px] text-[15px] font-normal leading-[26px] tracking-[0.01em] text-[#061426] sm:text-[16px]">
              Explore selected examples of technologies, projects and
              operational challenges demonstrating our approach to innovation and
              problem-solving.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:items-center lg:w-[820px] lg:shrink-0 lg:gap-6">
            <div className="relative h-[380px] w-full overflow-hidden rounded-[20px] sm:h-[460px] lg:h-[580px]">
              <Image
                src="/images/case-studies-hero/img-1.png"
                alt="Rail maintenance machine on track"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/40 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col gap-5 lg:gap-6">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] sm:h-[290px] lg:h-[383px]">
                <Image
                  src="/images/case-studies-hero/img-2.png"
                  alt="Desert sand dunes environment"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] sm:h-[290px] lg:h-[383px]">
                <Image
                  src="/images/case-studies-hero/img-3-clean.png"
                  alt="Smart mapping network visualization"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 via-white/25 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CaseStudiesSection
        eyebrow="Our Experience"
        heading={
          <>
            Explore Selected <span className="text-[#008FDB]">Examples</span>
          </>
        }
        description={null}
        bgClassName="bg-white"
        studies={CASE_STUDY_EXAMPLES}
      />

      <InfoRequestBanner />

      <CtaSection />
      <Footer />
    </div>
  );
}
