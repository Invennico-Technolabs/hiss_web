import { Briefcase, ChartNoAxesCombined, FileSearch, Users } from "lucide-react";
import Hero from "@/components/Hero";
import IntelligentPlanningOverview from "@/components/IntelligentPlanningOverview";
import PlatformSection from "@/components/PlatformSection";
import SmarterPlanningSection from "@/components/SmarterPlanningSection";
import DifferentiatorSection from "@/components/DifferentiatorSection";
import ProcessSection, { type ProcessStep } from "@/components/ProcessSection";
import ApproachSection from "@/components/ApproachSection";
import IndustriesSection from "@/components/IndustriesSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const INTELLIGENT_PLANNING_STEPS: ProcessStep[] = [
  {
    title: "Understand the Work",
    description:
      "Identify planned activities, operational requirements, task demands and relevant risks.",
    icon: <Briefcase className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />,
  },
  {
    title: "Understand the Workforce",
    description:
      "Consider workforce availability, competencies, authorisations, working patterns and resource information.",
    icon: <Users className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />,
  },
  {
    title: "Assess and Plan",
    description:
      "Bring workforce and task information together, incorporating fatigue and competency impact assessments to support informed resource planning.",
    icon: <FileSearch className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />,
  },
  {
    title: "Review and Improve",
    description:
      "Use shift reporting, performance information and operational outcomes to support learning and future planning decisions.",
    icon: (
      <ChartNoAxesCombined className="h-8 w-8 stroke-[1.6] text-[#008FDB]" />
    ),
  },
];

export default function IntelligentPlanningPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero
        activeHeaderItem="Products"
        layout="stacked"
        backgroundImage="/images/intelligent-planning-hero.png"
        eyebrow="INTELLIGENT PLANNING"
        title={
          <>
            The Right <span className="text-[#35B9FF]">People</span>. The Right{" "}
            <span className="text-[#35B9FF]">Skills</span>.
            <br />
            The Right <span className="text-[#35B9FF]">Task</span>. The Right{" "}
            <span className="text-[#35B9FF]">Time</span>.
          </>
        }
        primaryCtaLabel="Explore the Platform"
        primaryCtaHref="/under-construction?page=Platform"
        secondaryCtaLabel="Request a Demo"
        secondaryCtaHref="/under-construction?page=Request+a+Demo"
      />

      <IntelligentPlanningOverview />
      <PlatformSection />
      <SmarterPlanningSection bordered />
      <DifferentiatorSection />
      <ProcessSection
        eyebrow="How Intelligent Planning Works"
        maxWidthClass="max-w-[1440px]"
        heading={
          <>
            Connecting People, Tasks and Operational{" "}
            <span className="text-[#008FDB]">Intelligence</span>.
          </>
        }
        steps={INTELLIGENT_PLANNING_STEPS}
      />
      <ApproachSection
        sectionId="built-around-operation"
        eyebrow="Built Around Your Operation"
        containerWidthClass="max-w-[1440px]"
        contentWidthClass="lg:max-w-[600px]"
        headingClassName="lg:text-[40px] lg:leading-[60px]"
        heading={
          <>
            Your Operation Is Unique. Your{" "}
            <br className="hidden xl:block" />
            <span className="text-[#008FDB]">Planning System</span> Should{" "}
            <span className="text-[#008FDB]">Reflect</span>{" "}
            <br className="hidden xl:block" />
            That.
          </>
        }
        body={
          <div className="space-y-4 text-[16px] font-normal leading-[26px] tracking-[0.01em] text-[#656C75]">
            <p>
              No two organisations plan their workforce in exactly the same way.
              Shift patterns, competency requirements, safety procedures, work
              activities and operating environments all vary.
            </p>
            <p>
              At HISS, we don&apos;t believe organisations should be forced into
              a rigid, generic planning model. We work collaboratively to
              understand how your operation works and shape a solution around
              the requirements that matter. Our modular approach provides a
              flexible foundation for connected resource planning.
            </p>
          </div>
        }
        highlight={null}
        ctaLabel="Discover Our Approach"
        ctaHref="/under-construction?page=Our+Approach"
        image="/images/built-around-operation.png"
        imageAlt="Team collaborating on operational planning"
        imageWidthClass="lg:w-[680px]"
      />
      <IndustriesSection />
      <CtaSection
        heading={
          <>
            Better <span className="text-[#35B9FF]">Planning</span> Starts with
            <br />
            Better <span className="text-[#35B9FF]">Understanding</span>.
          </>
        }
        body={
          <div className="space-y-4">
            <p>
              Discover how Intelligent Planning can connect people, tasks and
              operational intelligence to support your organisation.
            </p>
            <p>
              The Right People. The Right Skills. The Right Task. At The Right
              Time
            </p>
          </div>
        }
        primaryCtaLabel="Request a Demo"
        primaryCtaHref="/under-construction?page=Request+a+Demo"
        secondaryCtaLabel="Discuss Your Requirements"
        secondaryCtaHref="/under-construction?page=Discuss+Your+Requirements"
      />

      <Footer />
    </div>
  );
}
