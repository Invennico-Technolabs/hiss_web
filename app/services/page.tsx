import Image from "next/image";
import Hero from "@/components/Hero";
import ApproachSection from "@/components/ApproachSection";
import ConsultancyServicesGrid from "@/components/ConsultancyServicesGrid";
import ProcessSection, { type ProcessStep } from "@/components/ProcessSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const CONSULTANCY_APPROACH_STEPS: ProcessStep[] = [
  {
    title: "Listen",
    description:
      "Understand the challenges, objectives and operational environment.",
    icon: (
      <Image
        src="/images/consultancy-approach/listen.svg"
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 object-contain"
      />
    ),
  },
  {
    title: "Assess",
    description:
      "Review existing arrangements, identify opportunities and evaluate practical options.",
    icon: (
      <Image
        src="/images/consultancy-approach/assess.svg"
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 object-contain"
      />
    ),
  },
  {
    title: "Develop",
    description:
      "Work collaboratively to develop improvements that fit the organisation.",
    icon: (
      <Image
        src="/images/consultancy-approach/develop.svg"
        alt=""
        width={44}
        height={46}
        className="h-12 w-12 object-contain"
      />
    ),
  },
  {
    title: "Support",
    description:
      "Assist with implementation, review outcomes and support sustainable improvement.",
    icon: (
      <Image
        src="/images/consultancy-approach/support.svg"
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 object-contain"
      />
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        activeHeaderItem="Services"
        layout="stacked"
        backgroundImage="/images/services-hero.jpg"
        heightClass="lg:h-[879px]"
        eyebrow="CONSULTANCY & SERVICES"
        title="Experience That Makes a Difference."
        subtitle="Practical Expertise. Smarter Processes. Better Outcomes."
        showActions={false}
        scrollDownHref="#services-overview"
      />

      <ApproachSection
        sectionId="services-overview"
        containerWidthClass="max-w-[1440px]"
        contentWidthClass="lg:max-w-[640px]"
        eyebrow={null}
        heading={null}
        body={
          <p>
            At HISS, our expertise extends beyond software development.
            <br />
            We combine operational experience, technical knowledge and an
            understanding of complex, safety-critical environments to help
            organisations improve the way they work. From operational
            improvement and asset management to digital transformation and
            management systems, we work alongside our clients to understand
            their challenges and deliver practical solutions.
          </p>
        }
        highlight="We Don't Just Recommend Change. We Help Make It Work."
        ctaLabel="Explore Our Services"
        ctaHref="#services"
        secondaryCtaLabel="Talk to HISS"
        secondaryCtaHref="/under-construction?page=Contact"
        image="/images/services-overview.jpg"
        imageAlt="HISS consultancy team reviewing operational plans"
        imageWidthClass="lg:w-[660px]"
        imageHeightClass="lg:h-[660px]"
      />

      <ConsultancyServicesGrid />

      <ProcessSection
        eyebrow="Our Consultancy Approach"
        maxWidthClass="max-w-[1440px]"
        heading={
          <>
            Practical <span className="text-[#008FDB]">Advice</span>. Real{" "}
            <span className="text-[#008FDB]">Understanding</span>. Meaningful{" "}
            <span className="text-[#008FDB]">Outcomes</span>.
          </>
        }
        steps={CONSULTANCY_APPROACH_STEPS}
      />

      <CtaSection
        heading={
          <>
            Let&apos;s Understand Your{" "}
            <span className="text-[#008FDB]">Challenge</span>.
          </>
        }
        body={
          <p>
            Whether you&apos;re reviewing an operational process, developing a
            management system, improving asset performance or exploring a digital
            opportunity, HISS can provide practical support.
          </p>
        }
        primaryCtaLabel="Discuss Your Requirements"
        primaryCtaHref="/under-construction?page=Contact"
      />
      <Footer />
    </div>
  );
}
