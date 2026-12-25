import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteButton from "@/components/v2/SiteButton";
import SplitSection from "@/components/v2/SplitSection";
import ContentSection from "@/components/v2/ContentSection";
import CtaBand from "@/components/v2/CtaBand";
import BenefitsGrid from "@/components/v2/BenefitsGrid";
import InsightCards from "@/components/v2/InsightCards";
import Visual from "@/components/v2/Visual";
import LayeredVisual from "@/components/v2/LayeredVisual";
import { getPage, findSection, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_PROBLEMS = [
  { title: "Disconnected data", description: "Bring fragmented operational information together." },
  { title: "Operational uncertainty", description: "Make performance and risks easier to understand." },
  { title: "Inefficient workflows", description: "Replace manual processes with purpose-built software." },
];

const DEFAULT_INSIGHTS = [
  {
    title: "Unlocking operational data",
    description: "Why existing operational data is an untapped resource.",
    image: "/images/v2/highway.jpg",
    href: "/insights/unlocking-operational-data",
  },
  {
    title: "Less maintenance, better performance",
    description: "How measurement and verification can support smarter interventions.",
    image: "/images/v2/tamper.jpg",
    href: "/insights/less-maintenance-better-performance",
  },
  {
    title: "Planning around human performance",
    description: "Connecting workforce capability with operational demand.",
    image: "/images/v2/dashboard-laptop.jpg",
    contain: true,
    href: "/insights/planning-around-human-performance",
  },
];

export default async function Home() {
  const page = await getPage("home");

  const hero = findSection(page, "section.hero");
  const about = findSection(page, "section.about-split");
  const problems = findSection(page, "section.benefits");
  const cta = findSection(page, "section.cta-band");
  const technology = findSection(page, "section.split");
  const insights = findSection(page, "section.insights-grid");

  const problemItems = problems?.items && problems.items.length > 0 ? problems.items : DEFAULT_PROBLEMS;

  const insightItems =
    insights?.items && insights.items.length > 0
      ? insights.items.map((item, index) => ({
          title: item.title,
          description: item.description,
          href: item.href ?? "/insights",
          image: resolveMediaUrl(item.image) ?? DEFAULT_INSIGHTS[index % DEFAULT_INSIGHTS.length].image,
        }))
      : DEFAULT_INSIGHTS;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Home" />
      <section className="relative overflow-hidden bg-hiss-navy text-white">
        <div className="absolute inset-0">
          <Image
            src={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/bridge.jpg"}
            alt="Infrastructure and technology concept"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-hiss-navy via-hiss-navy/85 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[580px] w-full max-w-[1240px] flex-col items-start justify-center px-[5%] py-20">
          <Image
            src="/images/v2/hiss-logo.svg"
            alt="HISS"
            width={260}
            height={41}
            className="mb-[30px] shrink-0 invert"
            style={{ width: "clamp(170px, 20vw, 260px)", height: "auto" }}
          />
          <h1 className="m-0 mb-6 max-w-[820px] text-[clamp(40px,5.2vw,68px)] font-bold leading-[1.05] tracking-[-0.03em]">
            {hero?.title ?? "We think differently"}
          </h1>
          <p className="mb-7 max-w-[820px] text-[20px] leading-[1.6] text-[#d7e4ed]">
            <span className="block">{hero?.descriptionLine1 ?? "Software and digital systems simplified."}</span>
            <span className="block">
              {hero?.descriptionLine2 ?? "We work with you to innovate, building technology that fits you"}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <SiteButton
              href={hero?.primaryCtaHref ?? "/products"}
              label={hero?.primaryCtaLabel ?? "Explore our products"}
              variant="solid"
            />
            <SiteButton
              href={hero?.secondaryCtaHref ?? "/about"}
              label={hero?.secondaryCtaLabel ?? "Discover HISS"}
              variant="outline"
            />
          </div>
        </div>
      </section>

      <SplitSection
        eyebrow={about?.eyebrow ?? "About HISS"}
        title={about?.title ?? "Technology should fit you."}
        copy={
          about?.copy ??
          "At HISS, we make software and digital systems easy. Whether you are adopting one of our products or developing a solution of your own, we work with you to understand your requirements and the way you operate. We believe the product should fit you, not the other way around."
        }
        action={<SiteButton href={about?.buttonHref ?? "/about"} label={about?.buttonLabel ?? "About us"} />}
        visual={<LayeredVisual tag="Connected operational data" />}
      />

      <ContentSection eyebrow={problems?.eyebrow ?? "What we solve"} title={problems?.title ?? "Complex problems. Practical solutions."} alt>
        <BenefitsGrid items={problemItems} />
        <div className="mt-8">
          <SiteButton
            href={problems?.buttonHref ?? "/products"}
            label={problems?.buttonLabel ?? "Discover our products"}
          />
        </div>
      </ContentSection>

      <CtaBand
        heading={cta?.heading ?? undefined}
        copy={cta?.copy ?? undefined}
        buttonLabel={cta?.buttonLabel ?? undefined}
        buttonHref={cta?.buttonHref ?? undefined}
      />

      <SplitSection
        eyebrow={technology?.eyebrow ?? "Our technology"}
        title={technology?.title ?? "From raw data to actionable intelligence."}
        copy={
          technology?.copy ??
          "We connect existing machine, workforce and survey information, apply engineering logic and deliver clear, usable insights."
        }
        action={
          <SiteButton
            href={technology?.buttonHref ?? "/technology"}
            label={technology?.buttonLabel ?? "Explore our technology"}
          />
        }
        visual={
          <Visual
            src={resolveMediaUrl(technology?.image) ?? "/images/v2/dashboard-laptop.jpg"}
            alt="Analytics dashboard on a laptop"
            tag={technology?.imageTag ?? "Analytics interface"}
            contain={technology?.imageContain ?? true}
          />
        }
      />

      <ContentSection eyebrow={insights?.eyebrow ?? "Insights"} title={insights?.title ?? "Ideas shaping digital and operational performance"} alt>
        <InsightCards items={insightItems} />
      </ContentSection>

      <Footer />
    </main>
  );
}
