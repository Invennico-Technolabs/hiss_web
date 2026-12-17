import Hero from "@/components/Hero";
import IntelligentPlanningOverview from "@/components/IntelligentPlanningOverview";
import YourSolutionSection from "@/components/YourSolutionSection";
import BespokePillarsSection from "@/components/BespokePillarsSection";
import HowWeWorkSection from "@/components/HowWeWorkSection";
import WhyBespokeSection from "@/components/WhyBespokeSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function BespokeSolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        activeHeaderItem="Products"
        layout="stacked"
        backgroundImage="/images/bespoke-solutions.webp"
        eyebrow="BESPOKE SOLUTIONS"
        title={
          <>
            Your Challenges. Our <span className="text-[#008FDB]">Innovation</span>.
          </>
        }
        subtitle="We design software around your organisation, your people and your processes. From a new application to connecting existing systems, we work with you to create a solution that fits."
        primaryCtaLabel="Discuss a Project"
        primaryCtaHref="/contact-us"
      />

      <IntelligentPlanningOverview
        id="bespoke-solutions-overview"
        topHighlight="Software Designed Around Your Business. Not the Other Way Around."
        firstParagraph="Every organisation operates differently. Its people, processes, systems and challenges are unique. Yet too often, organisations are expected to adapt the way they work to accommodate generic software."
        secondParagraph="At HISS, we believe technology should fit the organisation. We work closely with clients to understand their operational environment, identify opportunities and develop software solutions that address real business needs. From individual applications to integrated digital platforms, we combine industry experience, modern software engineering and intuitive design to create practical technology."
        bottomHighlight="We Don't Make You Fit the System. We Make the System Fit You."
      />
      <YourSolutionSection sectionId="bespoke-pillars" />
      <BespokePillarsSection sectionId="bespoke-pillars" />
      <HowWeWorkSection />
      <WhyBespokeSection />
      <CtaSection
        heading={
          <>
            Stop Collecting Data Without
            <br />
            Unlocking Its <span className="text-[#35B9FF]">Value</span>.
          </>
        }
        body={
          <p>
            Discover how connected Bespoke Solutions can support better
            operational performance and continual improvement.
          </p>
        }
        primaryCtaLabel="Discuss Your Requirements"
        primaryCtaHref="/contact-us"
        secondaryCtaLabel="Discuss Bespoke Solutions"
        secondaryCtaHref="/contact-us"
      />

      <Footer />
    </div>
  );
}
