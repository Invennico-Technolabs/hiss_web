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
import ImageTrio from "@/components/v2/ImageTrio";
import TechSplitSection from "@/components/v2/TechSplitSection";

const CHALLENGE_ITEMS = [
  "Asset information is fragmented across teams, systems and lifecycle stages.",
  "Planning, intervention and delivery decisions are made without a complete view of asset performance.",
  "The evidence of what was delivered, and its effect on the asset, is not consistently fed back into future decisions.",
];

const CHALLENGE_EXAMPLES: [string, string, string?][] = [
  [
    "Disconnected information",
    "A road authority may hold inspections, drainage records, work orders and asset condition in separate systems. Without a connected view, teams spend time reconciling data and may miss important relationships.",
  ],
  [
    "Incomplete decision context",
    "A utility may schedule a pump replacement based on a reported fault without connecting previous repairs, asset criticality, usage, condition and service impact.",
  ],
  [
    "A missing feedback loop",
    "A facilities team completes an intervention, but the acceptance evidence and measured performance remain separate from the asset register. Future plans cannot easily reflect what was actually achieved.",
  ],
];

const SOLUTION_ITEMS = [
  "Connect the whole asset and its information.",
  "Prioritise interventions using condition, criticality, risk and performance.",
  "Link asset planning with operational delivery.",
  "Verify outcomes against requirements, baseline and design.",
  "Feed performance evidence back into lifecycle strategy.",
];

const SOLUTION_EXAMPLES: [string, string, string?][] = [
  [
    "Whole-asset intelligence",
    "Connect existing information across asset registers, inspections, surveys, design, work orders and operational systems. Use consistent identifiers and locations to relate information across the asset lifecycle.",
    "An organised, connected view of the asset and its supporting evidence.",
  ],
  [
    "Evidence-led planning",
    "A network manager reviews condition and degradation alongside operational demand, criticality, risk, available budgets and historical interventions to support the right maintenance or renewal decision.",
    "Better-informed priorities, with the context available for human review.",
  ],
  [
    "Connected delivery",
    "Translate the planned intervention into an operational work package, link relevant asset data and track actual work, resources and records against the requirement.",
    "A clearer view of the relationship between the plan and delivery.",
  ],
  [
    "Verification and assurance",
    "Compare agreed quality and condition measurements before and after delivery against the relevant specification, design or performance target. Acknowledged exceptions can inform further review.",
    "Evidence of what was delivered and how it affects the asset.",
  ],
  [
    "Continuous improvement",
    "Connect the outcome of completed interventions to asset history, operational performance and subsequent planning. Identify patterns, repeat issues and opportunities to improve how work is delivered.",
    "A feedback loop supporting better whole-life decisions.",
  ],
];

const TECH_ITEMS = [
  {
    title: "Asset, operational and enterprise information integration",
    description: "Connect agreed asset registers, operational systems, surveys, sensors and work records.",
  },
  {
    title: "Location, asset hierarchy and data correlation",
    description: "Relate data to the right asset, component, system or location.",
  },
  {
    title: "Configurable metrics, analytics and decision support",
    description: "Translate agreed asset requirements into comparable information and useful insight.",
  },
  {
    title: "Delivery assurance, reporting and feedback",
    description: "Make planned requirements, actual delivery and observed outcomes easier to compare.",
  },
];

const BENEFITS = [
  {
    title: "Whole-asset visibility",
    description:
      "Bring condition, work history, design requirements and performance together to understand the asset in context.",
  },
  {
    title: "Data-driven delivery",
    description:
      "Use evidence to connect planned work, operational execution and verification of the result.",
  },
  {
    title: "Better lifecycle decisions",
    description:
      "Understand what changed, why it matters and how future interventions can be improved.",
  },
];

const OPAS_ITEMS = [
  "Tamping and surfacing: compare pre- and post-intervention geometry.",
  "Ballast cleaning: assess cutting depth, cant and target achievement.",
  "Track geometry surveys: visualise alignment, level, cant and gauge.",
  "GPR analysis: interpret supplied network condition and obstruction data.",
  "Machine and asset performance: connect intervention records to mapped locations.",
];

const OPAS_EXAMPLES: [string, string, string?][] = [
  [
    "Tamping / surfacing · Verify achieved quality",
    "For a completed tamping intervention, OPAS compares pre- and post-work level, alignment and cant, with separate comparisons against the design target. Standard deviation and other agreed metrics help identify residual geometry issues.",
    "Evidence of maintenance improvement and design achievement at site level.",
  ],
  [
    "Ballast cleaning · Monitor cutting performance",
    "A cleaning machine records cutting depth and cant over a site. OPAS presents these against the specified target and correlates relevant pre- and post-intervention data.",
    "Identify areas that warrant further engineering review rather than relying on a single overall average.",
  ],
  [
    "Track geometry · Combine survey evidence",
    "A trolley survey captures alignment, level, cant and gauge. OPAS locates those measurements along the worksite and visualises them alongside other available intervention records.",
    "A consistent view of measured track condition across systems.",
  ],
  [
    "GPR · Understand subsurface condition",
    "A network team provides GPR survey results. OPAS can display supplied ballast condition indicators and georeferenced obstruction detections alongside geometry and interventions.",
    "Better context for planning inspections, targeted maintenance or further investigation.",
  ],
  [
    "Machine and asset performance · Connect the work to the outcome",
    "GPS traces, machine work records and survey information are correlated to show where interventions took place and what was measured afterwards.",
    "Build comparable intervention histories and support future asset decisions.",
  ],
];

export default function AssetIntelligencePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Our products", href: "/products" },
          { label: "Asset Intelligence" },
        ]}
      />

      <PageHero
        eyebrow="HISS / Our products"
        title="Asset Intelligence"
        description="Connect the entire asset lifecycle. Deliver better outcomes through data."
        backgroundImage="/images/v2/highway.jpg"
      />

      <SplitSection
        eyebrow="Overview"
        title="Think beyond the individual asset."
        copy="HISS takes a whole-asset approach to intelligence, connecting asset information, condition, design, planning, delivery, quality, cost and performance. We work with you to bring existing systems and evidence together, turning fragmented information into a data-driven delivery system that fits your organisation. Whether you manage infrastructure, utilities, facilities, plant or other asset portfolios, the principle remains the same: understand the entire asset and how your decisions affect its performance over time."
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
        title="One connected asset lifecycle"
        description="From asset knowledge and planning, through delivery and assurance, to performance feedback. We think differently by connecting the decisions, information and people that influence the entire asset."
        visualSrc="/images/v2/bridge.jpg"
        tag="One connected asset lifecycle"
      />

      <ScenarioSection
        label="Our solution"
        title="From information to action"
        items={SOLUTION_ITEMS}
        examples={SOLUTION_EXAMPLES}
      />

      <TechSplitSection
        visualSrc="/images/v2/dashboard-laptop.jpg"
        tag="Technical illustration"
        items={TECH_ITEMS}
      />

      <SplitSection
        eyebrow="Example solution · Railway"
        title="OPAS — a connected railway asset solution"
        copy="OPAS is one solution within our wider Asset Intelligence offering. It demonstrates how railway machine, track geometry, survey, geospatial and operational data can be brought together to understand an asset and verify maintenance outcomes."
        extraCopy="The railway application is an example of the whole-asset approach, not the limit of our technology. We adapt our asset systems to the requirements of the asset, organisation and sector."
        visual={<Visual src="/images/v2/tamper.jpg" alt="OPAS railway application" tag="OPAS railway application" />}
      />

      <ScenarioSection
        label="OPAS example"
        title="From railway data to verified outcomes"
        items={OPAS_ITEMS}
        examples={OPAS_EXAMPLES}
        alt
      />

      <ContentSection eyebrow="OPAS capabilities" title="Multiple data sources. One operational view.">
        <ImageTrio
          items={[
            { src: "/images/v2/mapping.jpg", caption: "Geospatial mapping" },
            { src: "/images/v2/trv-data.jpg", caption: "Track geometry" },
            { src: "/images/v2/gpr-data.jpg", caption: "Subsurface data" },
          ]}
        />
      </ContentSection>

      <ContentSection eyebrow="Key benefits" title="Designed to improve operational decisions">
        <BenefitsGrid items={BENEFITS} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
