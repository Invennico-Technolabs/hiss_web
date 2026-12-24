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

const HOW_IT_WORKS = [
  { title: "01 · Connect", description: "Ingest files, APIs and operational records." },
  { title: "02 · Process", description: "Validate, correlate and apply engineering logic." },
  {
    title: "03 · Visualise",
    description: "Deliver dashboards, maps, reporting and decision support.",
  },
];

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Our Technology" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Our Technology" }]} />

      <PageHero
        title="Our Technology"
        description="Connecting information, simplifying processes and making technology work for you."
        backgroundImage="/images/v2/bridge.jpg"
      />

      <SplitSection
        eyebrow="Data integration"
        title="Start with the information you already have."
        copy="Our software is designed to connect asset information, operational records, workforce data, surveys, sensors and enterprise systems, so organisations can link their existing information to planning, delivery and performance."
        visual={
          <Visual src="/images/v2/dashboard-laptop.jpg" alt="" tag="Connected operational information" contain />
        }
      />

      <ContentSection eyebrow="How it works" title="A consistent path from data to decisions" alt>
        <BenefitsGrid items={HOW_IT_WORKS} />
      </ContentSection>

      <SplitSection
        eyebrow="Software architecture"
        title="Built around operational requirements"
        copy="Configurable workflows, user permissions, visual analytics and integration interfaces support practical deployment in complex environments."
        action={<SiteButton href="/products" label="Explore our products" />}
        visual={<Visual src="/images/v2/dashboard-laptop.jpg" alt="" tag="Example dashboard" contain />}
      />

      <CtaBand />

      <Footer />
    </main>
  );
}
