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
import Honeycomb from "@/components/v2/Honeycomb";
import TechBulletList from "@/components/v2/TechBulletList";

const CHALLENGE_ITEMS = [
  "Workforce information is fragmented across separate systems.",
  "Competency and fatigue constraints are difficult to evaluate together.",
  "Manual planning can obscure operational risks and resource gaps.",
];

const CHALLENGE_EXAMPLES: [string, string, string?][] = [
  [
    "Fragmented workforce information",
    "A planner receives a new work order, but checks a roster, training records, fatigue information and previous shift reports separately. Each source tells only part of the story.",
  ],
  [
    "Fatigue and competency are assessed in isolation",
    "A crane operator meets working-hours limits and holds a valid certificate, yet the task is demanding, occurs at night and follows a period without operating that equipment.",
  ],
  [
    "Resource planning can hide operational risks",
    "A team is selected on availability alone. Experience, task complexity and equipment suitability may not be fully considered before the shift is allocated.",
  ],
];

const SOLUTION_ITEMS = [
  "Apply a scoring index to the task and its fatigue-related stressors.",
  "Factor skill fade into competency assessments and trigger appropriate mitigation.",
  "Match workforce capability and readiness to operational requirements.",
];

const SOLUTION_EXAMPLES: [string, string, string?][] = [
  [
    "Fatigue · Task stressor index",
    "For a demanding night shift, HPE applies a configurable scoring index to the task, combining relevant stressors such as duration, time of day, workload, environment and recovery opportunity with available individual and roster information.",
    "A task-specific assessment, with elevated scores flagged for mitigation or review.",
  ],
  [
    "Competency · Skill fade and mitigation",
    "A qualified forklift or crane operator has not performed a particular task recently. HPE evaluates recency, frequency, experience and task complexity against the competency requirements; skill-fade rules can trigger suitable mitigation, such as refresher training, supervised practice or reassessment.",
    "A consistent required competency standard across employees, with evidence-based mitigation rather than assuming a valid certificate means equal proficiency.",
  ],
  [
    "Intelligent planning · Matching people to tasks",
    "A new work order is matched against task requirements, resource availability, competency records, fatigue assessments and previous shift data. HPE identifies unsuitable allocations and proposes suitable alternatives for authorised approval.",
    "Better-informed decisions, with the rationale and outstanding actions retained for review.",
  ],
];

const TECH_ITEMS = [
  {
    title: "Work order and roster integration",
    description: "Import work requirements and available personnel from agreed planning systems.",
  },
  {
    title: "Competency and fatigue information",
    description: "Use relevant validated records and recency of task exposure.",
  },
  {
    title: "Configurable decision-support logic",
    description: "Assess task stressors, skill fade and suitability against agreed rules.",
  },
  {
    title: "Dashboards, approvals and feedback",
    description: "Present proposed allocations and retain decisions and completed mitigation.",
  },
];

const BENEFITS = [
  {
    title: "Better visibility",
    description: "Understand workforce readiness before work begins.",
  },
  {
    title: "More informed allocation",
    description: "Align capability with operational requirements.",
  },
  {
    title: "Consistent decisions",
    description: "Support a structured, auditable planning process.",
  },
];

export default function HumanPerformanceEnginePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Our products", href: "/products" },
          { label: "Human Performance Engine" },
        ]}
      />

      <PageHero
        eyebrow="HISS / Our products"
        title="Human Performance Engine"
        description="Intelligent workforce planning for safety-critical operations."
        backgroundImage="/images/v2/yard.jpg"
      />

      <SplitSection
        eyebrow="Overview"
        title="The right capability, in the right place, at the right time."
        copy="Operational performance depends on more than availability. HPE is designed to bring competency, fatigue, work requirements and workforce information together to support informed planning decisions."
        action={<SiteButton href="/contact-us" label="Discuss your requirements" />}
        visual={
          <Visual
            src="/images/v2/dashboard-laptop.jpg"
            alt="HISS workforce dashboard on a laptop"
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
        title="From planning to practical decisions"
        description="A single operational view can bring task demand, employee suitability and previous shift information together before a plan is issued."
        visualSrc="/images/v2/dashboard-laptop.jpg"
        tag="From planning to practical decisions"
        contain
      />

      <ScenarioSection
        label="Our solution"
        title="From information to action"
        items={SOLUTION_ITEMS}
        examples={SOLUTION_EXAMPLES}
      />

      <section className="bg-hiss-light py-[65px]">
        <div className="mx-auto w-full max-w-[1240px] px-[5%]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[65px]">
            <div>
              <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
                Our technology
              </span>
              <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
                Modular by design. Connected by intelligence.
              </h2>
              <p className="max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted">
                The Human Performance Engine (HPE) is our complete, integrated workforce
                intelligence system.
              </p>
              <p className="mt-4 text-hiss-muted">
                Each module is designed as a standalone solution or can be combined with other
                modules to meet your specific operational requirements. Existing modules are
                available individually; forthcoming modules are marked Coming soon.
              </p>
              <p className="mt-4 text-hiss-muted">
                Organisations can start with a single module, integrate it with their existing
                systems and expand their capabilities over time. When combined, the modules form
                the Human Performance Engine, bringing workforce information together to support
                intelligent operational planning and decision-making.
              </p>
              <p className="mt-5 font-bold text-hiss-ink">
                Start with what you need. Build towards what you want.
              </p>
            </div>
            <Honeycomb />
          </div>

          <div className="mt-[30px] border-t border-hiss-line pt-[27px] sm:mt-[42px]">
            <h3 className="m-0 text-[22px] leading-[1.3] text-hiss-ink">
              Engineered around your operations
            </h3>
            <TechBulletList items={TECH_ITEMS} columns={2} />
          </div>
        </div>
      </section>

      <ContentSection eyebrow="Key benefits" title="Designed to improve operational decisions">
        <BenefitsGrid items={BENEFITS} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
