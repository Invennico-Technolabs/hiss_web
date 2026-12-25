import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ContentSection from "@/components/v2/ContentSection";
import InsightCards from "@/components/v2/InsightCards";
import CtaBand from "@/components/v2/CtaBand";
import { getAllInsights, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_ARTICLES = [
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

export default async function InsightsPage() {
  const insights = await getAllInsights();

  const articles =
    insights.length > 0
      ? insights.map((insight) => ({
          title: insight.title,
          description: insight.description,
          image: resolveMediaUrl(insight.image) ?? "/images/v2/highway.jpg",
          contain: insight.imageContain,
          href: `/insights/${insight.slug}`,
        }))
      : DEFAULT_ARTICLES;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Insights" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Insights" }]} />

      <PageHero
        title="Insights"
        description="Perspectives on software, digital systems and operational performance."
        backgroundImage="/images/v2/highway.jpg"
      />

      <ContentSection eyebrow="Editorial concepts" title="Explore our thinking">
        <InsightCards items={articles} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
