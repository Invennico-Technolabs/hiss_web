import { Gauge, Users, UsersRound } from "lucide-react";
import Hero from "@/components/Hero";
import IntelligentPlanningOverview from "@/components/IntelligentPlanningOverview";
import AssetIntelligenceCycleSection, {
  type CycleDetailCard,
} from "@/components/AssetIntelligenceCycleSection";
import SmarterPlanningSection, {
  type PlanningPillar,
} from "@/components/SmarterPlanningSection";
import DifferentiatorSection, {
  type DifferentiatorCard,
} from "@/components/DifferentiatorSection";
import ApproachSection from "@/components/ApproachSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const BESPOKE_CYCLE_CARDS: CycleDetailCard[] = [
  {
    number: "01",
    title: "Bespoke Development",
    lead: "Applications and software platforms designed around your requirements.",
  },
  {
    number: "02",
    title: "Systems Integration",
    lead: "Connect existing software, applications and information sources.",
  },
  {
    number: "03",
    title: "Digital Transformation",
    lead: "Replace disconnected and inefficient processes with practical digital solutions.",
  },
  {
    number: "04",
    title: "User-Focused Design",
    lead: "Create intuitive software that reflects how people actually work.",
  },
];

const BESPOKE_PILLARS: PlanningPillar[] = [
  {
    title: "BESPOKE SOFTWARE DEVELOPMENT",
    description: (
      <>
        <p className="font-medium text-[#061426]">
          Applications Designed Around Your Requirements.
        </p>
        <p className="mt-1">
          We design and develop applications and software platforms that address
          the specific needs of your organisation. From operational tools and
          management systems to complete digital platforms, our focus is on
          usability, practicality and performance.
        </p>
      </>
    ),
    icon: "/images/beyond-dashboards/connected-information.svg",
  },
  {
    title: "SYSTEMS INTEGRATION",
    description: (
      <>
        <p className="font-medium text-[#061426]">
          Make Your Existing Technology Work Together.
        </p>
        <p className="mt-1">
          Many organisations rely on multiple software systems that do not
          communicate effectively. We develop integrations and connected
          solutions that help information move between applications, departments
          and operational activities.
        </p>
      </>
    ),
    iconNode: <Gauge className="h-12 w-12 stroke-[1.6] text-[#008FDB]" />,
  },
  {
    title: "DIGITAL TRANSFORMATION",
    description: (
      <>
        <p className="font-medium text-[#061426]">
          Better Processes Through Better Technology.
        </p>
        <p className="mt-1">
          We work with clients to identify disconnected systems, manual
          processes and operational inefficiencies. We then design practical
          technology solutions to simplify work and improve visibility.
        </p>
      </>
    ),
    icon: "/images/beyond-dashboards/practical-recommendations.svg",
  },
  {
    title: "USER-FOCUSED SOFTWARE DESIGN",
    description: (
      <>
        <p className="font-medium text-[#061426]">
          Technology That Works for the People Using It.
        </p>
        <p className="mt-1">
          We believe software should make work easier, not more complicated.
          User experience is central to how we design and develop our solutions.
          We work to understand the user&apos;s tasks, responsibilities, working
          environment and operational constraints before determining how the
          software should function. Our objective is to create intuitive systems
          that people can use confidently, efficiently and effectively.
        </p>
      </>
    ),
    icon: "/images/beyond-dashboards/continuous-improvement.svg",
  },
];

const BESPOKE_CARDS: DifferentiatorCard[] = [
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

export default function BespokeSolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        activeHeaderItem="Products"
        layout="stacked"
        backgroundImage="/images/intelligent-planning-hero.png"
        eyebrow="BESPOKE SOLUTIONS"
        title="Your Challenges. Our Innovation."
        primaryCtaLabel="Explore Our Capabilities"
        primaryCtaHref="#bespoke-solutions-overview"
        secondaryCtaLabel="Discuss Your Project"
        secondaryCtaHref="/contact-us"
      />

      <IntelligentPlanningOverview
        id="bespoke-solutions-overview"
        topHighlight="Software Designed Around Your Business. Not the Other Way Around."
        firstParagraph="Every organisation operates differently. Its people, processes, systems and challenges are unique. Yet too often, organisations are expected to adapt the way they work to accommodate generic software."
        secondParagraph="At HISS, we believe technology should fit the organisation. We work closely with clients to understand their operational environment, identify opportunities and develop software solutions that address real business needs. From individual applications to integrated digital platforms, we combine industry experience, modern software engineering and intuitive design to create practical technology."
        bottomHighlight="We Don't Make You Fit the System. We Make the System Fit You."
      />
      <AssetIntelligenceCycleSection customCards={BESPOKE_CYCLE_CARDS} />
      <SmarterPlanningSection
        bordered
        eyebrow="Beyond Traditional Dashboards"
        heading={
          <>
            Bespoke <span className="text-[#008FDB]">Technology</span>.
            <br />
            Practical <span className="text-[#008FDB]">Outcomes</span>.
          </>
        }
        description={
          <>
            <p>
              We help organisations solve challenges where existing software
              does not provide the right fit.
            </p>
            <p>
              Whether developing a new application, integrating existing systems
              or improving a business process, our focus is on creating
              solutions that are useful, intuitive and effective.
            </p>
          </>
        }
        items={BESPOKE_PILLARS}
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
        cards={BESPOKE_CARDS}
      />
      <ApproachSection
        sectionId="built-around-assets"
        eyebrow="Built Around Your Assets"
        containerWidthClass="max-w-[1440px]"
        contentWidthClass="lg:max-w-[600px]"
        headingClassName="lg:text-[40px] lg:leading-[60px]"
        heading={
          <>
            <span className="xl:whitespace-nowrap">
              The <span className="text-[#008FDB]">Best Solution</span> Is the
              One That
            </span>
            <br className="hidden xl:block" /> Fits.
          </>
        }
        body={
          <div className="space-y-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
            <p>
              Sometimes an existing software product provides exactly what an
              organisation needs. But complex operations often require something
              different. Processes may be unique. Existing systems may need
              connecting. Operational requirements may not fit standard software
              functionality.
            </p>
            <p>
              HISS helps bridge that gap. We combine software engineering,
              collaborative development and practical operational understanding to
              create technology tailored to the challenges that matter. Our focus
              is not simply on delivering software that functions. It is on
              creating solutions that people find intuitive, useful and effective
              in their everyday work.
            </p>
          </div>
        }
        highlight={null}
        ctaLabel="Discover Our Approach"
        ctaHref="/about"
        image="/images/built-around-operation.png"
        imageAlt="Team collaborating on bespoke software solutions"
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
        primaryCtaHref="/under-construction?page=Bespoke+Solutions"
        secondaryCtaLabel="Discuss Asset Intelligence"
        secondaryCtaHref="/contact-us"
      />

      <Footer />
    </div>
  );
}
