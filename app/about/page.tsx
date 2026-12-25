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
import { getPage, findSection, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_APPROACH = [
  { title: "Understand", description: "Start with your people, processes and requirements." },
  { title: "Connect", description: "Bring together the information and systems that already work for you." },
  { title: "Deliver", description: "Configure or build intuitive software that fits the way you work." },
];

export default async function AboutPage() {
  const page = await getPage("about");

  const hero = findSection(page, "section.page-hero");
  const whoWeAre = findSection(page, "section.split");
  const approach = findSection(page, "section.benefits");
  const focus = findSection(page, "section.text");
  const cta = findSection(page, "section.cta-band");

  const approachItems = approach?.items && approach.items.length > 0 ? approach.items : DEFAULT_APPROACH;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="About" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "About HISS" }]} />

      <PageHero
        title={hero?.title ?? "About HISS"}
        description={
          hero?.description ??
          "We work with you to make software and digital systems simple, intuitive and effective."
        }
        backgroundImage={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/highway.jpg"}
      />

      <SplitSection
        eyebrow={whoWeAre?.eyebrow ?? "Who we are"}
        title={whoWeAre?.title ?? "Software that works with you"}
        copy={
          whoWeAre?.copy ??
          "HISS believes technology should adapt to your organisation, not require you to adapt to it. We work collaboratively to understand your people, processes and requirements, then configure our products or develop a bespoke solution around the way you work."
        }
        visual={
          <Visual
            src={resolveMediaUrl(whoWeAre?.image) ?? "/images/v2/highway.jpg"}
            alt="Infrastructure data"
            tag={whoWeAre?.imageTag ?? "Infrastructure data"}
            contain={whoWeAre?.imageContain}
          />
        }
      />

      <ContentSection eyebrow={approach?.eyebrow ?? "Our approach"} title={approach?.title ?? "Designed around your requirements"} alt>
        <BenefitsGrid items={approachItems} />
      </ContentSection>

      <ContentSection eyebrow={focus?.eyebrow ?? "Our focus"} title={focus?.title ?? "Software for complex operations"}>
        <p className="max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted">
          {focus?.copy ??
            "Our focus spans workforce intelligence, whole-asset intelligence and lifecycle performance, and bespoke software and digital systems across sectors."}
        </p>
        <div className="mt-6">
          <SiteButton href={focus?.buttonHref ?? "/products"} label={focus?.buttonLabel ?? "Explore our products"} />
        </div>
      </ContentSection>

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
