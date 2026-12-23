import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";
import ContentSection from "@/components/v2/ContentSection";
import BenefitsGrid from "@/components/v2/BenefitsGrid";
import CtaBand from "@/components/v2/CtaBand";
import SiteButton from "@/components/v2/SiteButton";
import Visual from "@/components/v2/Visual";

const APPROACH = [
  {
    title: "Understand",
    description: "Start with your people, processes and requirements.",
  },
  {
    title: "Connect",
    description: "Bring together the information and systems that already work for you.",
  },
  {
    title: "Deliver",
    description: "Configure or build intuitive software that fits the way you work.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="About" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "About HISS" }]} />

      <PageHero
        title="About HISS"
        description="We work with you to make software and digital systems simple, intuitive and effective."
        backgroundImage="/images/v2/highway.jpg"
      />

      <SplitSection
        eyebrow="Who we are"
        title="Software that works with you"
        copy="HISS believes technology should adapt to your organisation, not require you to adapt to it. We work collaboratively to understand your people, processes and requirements, then configure our products or develop a bespoke solution around the way you work."
        visual={<Visual src="/images/v2/highway.jpg" alt="Infrastructure data" tag="Infrastructure data" />}
      />

      <ContentSection eyebrow="Our approach" title="Designed around your requirements" alt>
        <BenefitsGrid items={APPROACH} />
      </ContentSection>

      <ContentSection eyebrow="Our focus" title="Software for complex operations">
        <p className="max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted">
          Our focus spans workforce intelligence, whole-asset intelligence and lifecycle
          performance, and bespoke software and digital systems across sectors.
        </p>
        <div className="mt-6">
          <SiteButton href="/#products" label="Explore our products" />
        </div>
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
