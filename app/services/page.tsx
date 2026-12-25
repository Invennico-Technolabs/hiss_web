import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";
import ContentSection from "@/components/v2/ContentSection";
import ServiceScenarioTable from "@/components/v2/ServiceScenarioTable";
import CtaBand from "@/components/v2/CtaBand";
import Visual from "@/components/v2/Visual";
import { getPage, findSection, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_SCENARIOS = [
  {
    left: "ISO",
    codes: ["9001", "14001", "45001"],
    title: "Management systems & audit preparation",
    description:
      "We support the development, review and audit readiness of quality (ISO 9001), environmental (ISO 14001) and occupational health and safety (ISO 45001) management systems. We review procedures, records and evidence, identify gaps and agree practical actions with your team.",
  },
  {
    left: "DMS · IMS",
    codes: ["QMS", "SMS", "EMS"],
    title: "Document, process & management systems",
    description:
      "We help you develop and manage Document Management Systems (DMS), Integrated Management Systems (IMS), Quality Management Systems (QMS), Safety Management Systems (SMS) and Environmental Management Systems (EMS). We simplify document ownership, version control, access and operational workflows to make information easier to find, use and maintain.",
  },
  {
    left: "Maintenance planning",
    codes: [],
    title: "Evidence-led intervention planning",
    description:
      "We support structured maintenance planning, helping your team prioritise interventions using available condition, asset and intervention records. We work with you to establish a consistent review and decision-making process.",
  },
  {
    left: "Asset management",
    codes: [],
    title: "Asset lifecycle & performance",
    description:
      "We help organisations interpret asset condition and performance information, bringing maintenance history and other evidence together to support asset lifecycle decisions and improvement.",
  },
  {
    left: "Railway data",
    codes: [],
    title: "Data management & reporting",
    description:
      "We help teams establish consistent data definitions, quality checks and reporting workflows across machine, survey and operational systems, so information can be interpreted and used effectively.",
  },
  {
    left: "Competency & human factors",
    codes: [],
    title: "Workforce capability & human performance",
    description:
      "We support competency management frameworks, training and human factors initiatives. We work with your team to define capability requirements, review intervals, risk factors and appropriate mitigation processes.",
  },
];

export default async function ServicesPage() {
  const page = await getPage("services");

  const hero = findSection(page, "section.page-hero");
  const consultancy = findSection(page, "section.split");
  const table = findSection(page, "section.service-table");
  const cta = findSection(page, "section.cta-band");

  const scenarios =
    table?.rows && table.rows.length > 0
      ? table.rows.map((row) => ({
          left: row.label,
          codes: row.codes ? row.codes.split(",").map((c) => c.trim()).filter(Boolean) : [],
          title: row.title,
          description: row.description,
        }))
      : DEFAULT_SCENARIOS;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Services" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Our Services" }]} />

      <PageHero
        title={hero?.title ?? "Our Services"}
        description={hero?.description ?? "Engineering and management expertise to support your operations."}
        backgroundImage={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/yard.jpg"}
      />

      <SplitSection
        eyebrow={consultancy?.eyebrow ?? "Consultancy & support"}
        title={consultancy?.title ?? "Practical expertise alongside our software"}
        copy={
          consultancy?.copy ??
          "HISS combines engineering knowledge with digital transformation and management system experience, helping teams solve operational problems and build sustainable processes."
        }
        visual={
          <Visual
            src={resolveMediaUrl(consultancy?.image) ?? "/images/v2/connected-data-streams.jpg"}
            alt="Connected data streams for a complete asset view"
            tag={consultancy?.imageTag ?? "Industrial operations"}
            contain={consultancy?.imageContain ?? true}
          />
        }
      />

      <ContentSection eyebrow={table?.eyebrow ?? "Our services"} title={table?.title ?? "Specialist consultancy and engineering support"} alt>
        <ServiceScenarioTable items={scenarios} />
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
