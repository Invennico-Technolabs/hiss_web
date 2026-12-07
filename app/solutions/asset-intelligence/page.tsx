import { Gauge, Users, UsersRound } from "lucide-react";
import Hero from "@/components/Hero";
import IntelligentPlanningOverview from "@/components/IntelligentPlanningOverview";
import AssetIntelligenceCycleSection from "@/components/AssetIntelligenceCycleSection";
import SmarterPlanningSection, {
  type PlanningPillar,
} from "@/components/SmarterPlanningSection";
import DifferentiatorSection, {
  type DifferentiatorCard,
} from "@/components/DifferentiatorSection";
import ApproachSection from "@/components/ApproachSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const BEYOND_DASHBOARDS_ITEMS: PlanningPillar[] = [
  {
    title: "Connected Information",
    description:
      "Bring together asset condition, operational outputs, maintenance history and relevant information from existing systems.",
    icon: "/images/beyond-dashboards/connected-information.svg",
  },
  {
    title: "Performance Intelligence",
    description:
      "Identify trends, understand changes and highlight improvement opportunities.",
    iconNode: <Gauge className="h-12 w-12 stroke-[1.6] text-[#008FDB]" />,
  },
  {
    title: "Practical Recommendations",
    description:
      "Support action through evidence-based insights and contextual recommendations.",
    icon: "/images/beyond-dashboards/practical-recommendations.svg",
  },
  {
    title: "Continuous Improvement",
    description:
      "Use operational outcomes and previous interventions to improve future decisions.",
    icon: "/images/beyond-dashboards/continuous-improvement.svg",
  },
];

const PERFORMANCE_LEVEL_CARDS: DifferentiatorCard[] = [
  {
    eyebrow: "Individual & Team Performance",
    title: "Better Information at the Point of Decision.",
    bg: "bg-[#FCF8EB]",
    iconNode: <Users className="h-11 w-11 stroke-[1.5] text-[#008FDB]" />,
    bullets: [
      "Understand equipment and operational performance.",
      "Identify potential issues and improvement opportunities.",
      "Support more informed day-to-day decisions.",
      "Learn from previous interventions and outcomes.",
    ],
  },
  {
    eyebrow: "Organisational Performance",
    title: "A More Complete Understanding of Your Assets.",
    bg: "bg-[#EEF9EE]",
    iconNode: <UsersRound className="h-11 w-11 stroke-[1.5] text-[#008FDB]" />,
    bullets: [
      "Identify recurring performance trends.",
      "Understand maintenance effectiveness.",
      "Support asset lifecycle planning.",
      "Inform maintenance and investment priorities.",
    ],
  },
];

export default function AssetIntelligencePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        activeHeaderItem="Products"
        layout="stacked"
        backgroundImage="/images/intelligent-planning-hero.png"
        eyebrow="ASSET INTELLIGENCE"
        title={
          <>
            From Information to <span className="text-[#35B9FF]">Action</span>.
          </>
        }
        primaryCtaLabel="Explore Asset Intelligence"
        primaryCtaHref="#asset-intelligence-overview"
        secondaryCtaLabel="Discuss Your Requirements"
        secondaryCtaHref="/contact-us"
      />

      <IntelligentPlanningOverview
        id="asset-intelligence-overview"
        topHighlight="Beyond Monitoring and Reporting. Intelligence That Drives Performance."
        firstParagraph="Most organisations generate significant amounts of information about their assets and operations. Yet too often, that information remains fragmented across systems, reports and departments. HISS Asset Intelligence is designed to do more than display information."
        secondParagraph="Our approach connects asset condition, maintenance history, equipment performance and operational data to develop a more complete understanding of how assets perform. By monitoring, reviewing and combining data from multiple sources, we aim to identify meaningful patterns, highlight improvement opportunities and support practical recommendations."
        bottomHighlight="Not Just What Happened. Why It Happened. What Comes Next."
      />
      <AssetIntelligenceCycleSection />
      <SmarterPlanningSection
        bordered
        eyebrow="Beyond Traditional Dashboards"
        heading={
          <>
            More Than <span className="text-[#008FDB]">Monitoring</span>.
            <br />
            More Than <span className="text-[#008FDB]">Reporting</span>.
          </>
        }
        description={
          <>
            <p>
              Traditional asset management systems often focus on displaying
              information. Dashboards, charts and reports provide visibility,
              but understanding what the information means can still require
              significant manual interpretation. We believe intelligent systems
              should do more.
            </p>
            <p>
              HISS is developing solutions that connect operational information,
              analyse performance relationships and help users understand what
              the evidence suggests. Our objective is to move from passive
              reporting towards meaningful decision support.
            </p>
          </>
        }
        items={BEYOND_DASHBOARDS_ITEMS}
      />
      <DifferentiatorSection
        eyebrow="Performance at Every Level"
        heading={
          <>
            Intelligence That Improves{" "}
            <span className="text-[#008FDB]">Performance</span> at Every Level.
          </>
        }
        description={
          <p>
            We believe Asset Intelligence should deliver value both to the
            individual using the information and to the wider organisation.
          </p>
        }
        cards={PERFORMANCE_LEVEL_CARDS}
      />
      <ApproachSection
        sectionId="built-around-assets"
        eyebrow="Built Around Your Assets"
        containerWidthClass="max-w-[1440px]"
        contentWidthClass="lg:max-w-[600px]"
        headingClassName="lg:text-[40px] lg:leading-[60px]"
        heading={
          <>
            Your <span className="text-[#008FDB]">Assets</span>. Your{" "}
            <span className="text-[#008FDB]">Data</span>. Your
            <br className="hidden xl:block" /> Operational Environment.
          </>
        }
        body={
          <div className="space-y-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
            <p>
              Every organisation manages different assets, information sources
              and maintenance challenges. HISS works with clients to understand
              their assets, operating requirements and available data.
            </p>
            <p>
              Rather than forcing every organisation into the same reporting
              structure, we develop adaptable solutions that reflect the
              decisions customers need to make. From machine performance
              analysis to asset condition and maintenance intelligence, our
              approach focuses on turning relevant information into useful
              outcomes.
            </p>
          </div>
        }
        highlight={null}
        ctaLabel="Discover Our Approach"
        ctaHref="/about"
        image="/images/built-around-operation.png"
        imageAlt="Team collaborating on asset intelligence"
        imageWidthClass="lg:w-[680px]"
      />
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
            Discover how connected Asset Intelligence can support better
            maintenance decisions, stronger operational performance and
            continual improvement.
          </p>
        }
        primaryCtaLabel="Explore the Possibilities"
        primaryCtaHref="/under-construction?page=Asset+Intelligence"
        secondaryCtaLabel="Discuss Asset Intelligence"
        secondaryCtaHref="/contact-us"
      />

      <Footer />
    </div>
  );
}
