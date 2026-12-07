import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoWeAreSection from "@/components/WhoWeAreSection";
import UserExperienceSection from "@/components/UserExperienceSection";
import SmarterPlanningSection, {
  type PlanningPillar,
} from "@/components/SmarterPlanningSection";
import PhilosophySection from "@/components/PhilosophySection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const HOW_WE_WORK_PRINCIPLES: PlanningPillar[] = [
  {
    number: "01",
    title: "Understand the Environment",
    description:
      "Every organisation operates differently. We begin by understanding the people, processes and challenges involved.",
  },
  {
    number: "02",
    title: "Put the User First",
    description:
      "We design practical, intuitive software that supports the realities of everyday work and encourages successful adoption.",
  },
  {
    number: "03",
    title: "Make Technology Fit",
    description:
      "We create adaptable solutions around operational requirements rather than expecting clients to conform to generic systems.",
  },
  {
    number: "04",
    title: "Connect Information",
    description:
      "Better decisions require meaningful intelligence, not simply more information.",
  },
  {
    number: "05",
    title: "Focus on Outcomes",
    description:
      "The purpose of technology is to deliver value and support continual improvement.",
  },
  {
    number: "06",
    title: "Work Collaboratively",
    description:
      "We believe the best outcomes come from working closely with the people who understand the operation.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" activeItem="About" />

      <Hero
        showHeader={false}
        activeHeaderItem="About"
        layout="stacked"
        backgroundImage="/images/about-hero.jpg"
        heightClass="lg:h-[879px]"
        title={
          <>
            We Think Differently.
            <br />
            <span className="text-[#35B9FF]">Technology That Fits</span>.
          </>
        }
        subtitle="HISS was founded on a simple belief: technology should make work easier, safer and more effective — not more complicated."
        showActions={false}
        scrollDownHref="#about-overview"
      />

      <WhoWeAreSection />
      <UserExperienceSection />
      <SmarterPlanningSection
        eyebrow="Our Approach"
        bordered
        heading={
          <>
            How We <span className="text-[#008FDB]">Work</span>
          </>
        }
        description={
          <p>
            Six principles shape every product, project and consultancy
            engagement we deliver.
          </p>
        }
        items={HOW_WE_WORK_PRINCIPLES}
      />

      <PhilosophySection />

      <CtaSection />
      <Footer />
    </div>
  );
}
