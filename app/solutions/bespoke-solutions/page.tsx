import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";
import ScenarioSection from "@/components/v2/ScenarioSection";
import ImageBand from "@/components/v2/ImageBand";
import ContentSection from "@/components/v2/ContentSection";
import BenefitsGrid from "@/components/v2/BenefitsGrid";
import CtaBand from "@/components/v2/CtaBand";
import SiteButton from "@/components/v2/SiteButton";
import Visual from "@/components/v2/Visual";
import TechSplitSection from "@/components/v2/TechSplitSection";

const CHALLENGE_ITEMS = [
  "Legacy systems do not exchange information effectively.",
  "Manual processes create duplicated effort and avoidable errors.",
  "Standard software does not fit specialist operational workflows.",
];

const CHALLENGE_EXAMPLES: [string, string, string?][] = [
  [
    "Systems do not communicate",
    "A machine produces usable measurement records, but the location sits in a different application and operators must manually match files.",
  ],
  [
    "Manual workflows introduce avoidable error",
    "A shift team copies records into several spreadsheets and renames files by hand, making records difficult to reconcile later.",
  ],
  [
    "Generic software does not suit specialist work",
    "An industrial workflow has unique permissions, handover steps and operational constraints that a standard package cannot accommodate.",
  ],
];

const SOLUTION_ITEMS = [
  "Discover requirements and map the existing process.",
  "Design a focused solution with clear acceptance criteria.",
  "Develop, test and integrate with agreed systems.",
  "Support implementation and handover.",
];

const SOLUTION_EXAMPLES: [string, string, string?][] = [
  [
    "Discovery · Understand the real problem",
    "For a machine-data workflow, we map the current process with operators and engineers, establish where information is lost and agree measurable acceptance criteria.",
    "A defined requirement based on the actual operating environment.",
  ],
  [
    "Design · Fit the workflow",
    "For a safety check-in process, we design around site access, user roles, record retention and the specific escalation requirements, rather than imposing a generic workflow.",
    "A proposed application aligned to how work is carried out.",
  ],
  [
    "Build · Integrate the information",
    "A standalone GNSS recorder can capture route files and, subject to an agreed machine interface, synchronise records with a measurement or work run for downstream analysis.",
    "Reduced dependence on manual renaming and reconciliation.",
  ],
  [
    "Implementation · Test and hand over",
    "Agreed functions are tested against example inputs and user workflows. Documentation, training and support responsibilities form part of the handover.",
    "A maintainable solution with clear ownership and acceptance evidence.",
  ],
];

const TECH_ITEMS = [
  {
    title: "Desktop and web applications",
    description: "Build the right interface for the equipment and user.",
  },
  {
    title: "API and file-based integration",
    description: "Exchange information with agreed existing systems.",
  },
  {
    title: "Workflow automation",
    description: "Automate repetitive work while retaining appropriate control.",
  },
  {
    title: "Operational interfaces",
    description: "Connect specialist equipment and validated data streams.",
  },
];

const BENEFITS = [
  {
    title: "Fit for purpose",
    description: "Software aligned to actual operational needs.",
  },
  {
    title: "Reduce manual work",
    description: "Automate repetitive data handling and workflows.",
  },
  {
    title: "Build for continuity",
    description: "Create maintainable solutions with clear handover.",
  },
];

export default function BespokeSolutionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Our products", href: "/products" },
          { label: "Bespoke Solutions" },
        ]}
      />

      <PageHero
        eyebrow="HISS / Our products"
        title="Bespoke Solutions"
        description="Software engineered around the way your business operates."
        backgroundImage="/images/v2/connected-data-streams.jpg"
      />

      <SplitSection
        eyebrow="Overview"
        title="When off-the-shelf software is not enough."
        copy="We develop targeted applications and integrations to solve operational problems that generic platforms cannot address. Our approach starts with the engineering requirement, not a predetermined technology."
        action={<SiteButton href="/contact-us" label="Discuss your requirements" />}
        visual={
          <Visual
            src="/images/v2/connected-data-streams.jpg"
            alt="Connected data streams for a complete asset view"
            tag="Product concept"
            contain
          />
        }
      />

      <ScenarioSection
        label="The challenge"
        title="The operational problem"
        items={CHALLENGE_ITEMS}
        examples={CHALLENGE_EXAMPLES}
        alt
      />

      <ImageBand
        title="Technology that fits your environment"
        description="Software should adapt to the operational requirement, rather than requiring the organisation to change to fit an off-the-shelf product."
        visualSrc="/images/v2/bridge.jpg"
        tag="Technology that fits your environment"
      />

      <ScenarioSection
        label="Our solution"
        title="From information to action"
        items={SOLUTION_ITEMS}
        examples={SOLUTION_EXAMPLES}
      />

      <TechSplitSection visualSrc="/images/v2/highway.jpg" tag="Technical illustration" items={TECH_ITEMS} />

      <ContentSection eyebrow="Key benefits" title="Designed to improve operational decisions">
        <BenefitsGrid items={BENEFITS} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
