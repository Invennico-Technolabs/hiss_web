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
import { getPage, findSection, findAllSections, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_HOW_IT_WORKS = [
  { title: "01 · Connect", description: "Ingest files, APIs and operational records." },
  { title: "02 · Process", description: "Validate, correlate and apply engineering logic." },
  { title: "03 · Visualise", description: "Deliver dashboards, maps, reporting and decision support." },
];

export default async function TechnologyPage() {
  const page = await getPage("technology");

  const hero = findSection(page, "section.page-hero");
  const splits = findAllSections(page, "section.split");
  const integration = splits[0];
  const architecture = splits[1];
  const howItWorks = findSection(page, "section.benefits");
  const cta = findSection(page, "section.cta-band");

  const howItWorksItems =
    howItWorks?.items && howItWorks.items.length > 0 ? howItWorks.items : DEFAULT_HOW_IT_WORKS;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Our Technology" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Our Technology" }]} />

      <PageHero
        title={hero?.title ?? "Our Technology"}
        description={
          hero?.description ?? "Connecting information, simplifying processes and making technology work for you."
        }
        backgroundImage={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/bridge.jpg"}
      />

      <SplitSection
        eyebrow={integration?.eyebrow ?? "Data integration"}
        title={integration?.title ?? "Start with the information you already have."}
        copy={
          integration?.copy ??
          "Our software is designed to connect asset information, operational records, workforce data, surveys, sensors and enterprise systems, so organisations can link their existing information to planning, delivery and performance."
        }
        visual={
          <Visual
            src={resolveMediaUrl(integration?.image) ?? "/images/v2/dashboard-laptop.jpg"}
            alt=""
            tag={integration?.imageTag ?? "Connected operational information"}
            contain={integration?.imageContain ?? true}
          />
        }
      />

      <ContentSection eyebrow={howItWorks?.eyebrow ?? "How it works"} title={howItWorks?.title ?? "A consistent path from data to decisions"} alt>
        <BenefitsGrid items={howItWorksItems} />
      </ContentSection>

      <SplitSection
        eyebrow={architecture?.eyebrow ?? "Software architecture"}
        title={architecture?.title ?? "Built around operational requirements"}
        copy={
          architecture?.copy ??
          "Configurable workflows, user permissions, visual analytics and integration interfaces support practical deployment in complex environments."
        }
        action={
          <SiteButton
            href={architecture?.buttonHref ?? "/products"}
            label={architecture?.buttonLabel ?? "Explore our products"}
          />
        }
        visual={
          <Visual
            src={resolveMediaUrl(architecture?.image) ?? "/images/v2/dashboard-laptop.jpg"}
            alt=""
            tag={architecture?.imageTag ?? "Example dashboard"}
            contain={architecture?.imageContain ?? true}
          />
        }
      />

      <CtaBand
        heading={cta?.heading ?? undefined}
        copy={cta?.copy ?? undefined}
        buttonLabel={cta?.buttonLabel ?? undefined}
        buttonHref={cta?.buttonHref ?? undefined}
      />

      <Footer />
    </main>
  );
}
