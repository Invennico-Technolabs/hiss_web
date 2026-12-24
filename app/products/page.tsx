import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ContentSection from "@/components/v2/ContentSection";
import InsightCards from "@/components/v2/InsightCards";
import CtaBand from "@/components/v2/CtaBand";

const PRODUCTS = [
  {
    title: "Human Performance Engine",
    description: "Connect workforce planning, competency, fatigue and operational demand.",
    tag: "Workforce intelligence",
    image: "/images/v2/yard.jpg",
    href: "/solutions/intelligent-planning",
  },
  {
    title: "Asset Intelligence",
    description:
      "Connect the entire asset lifecycle, from asset information and planning to delivery, assurance and performance.",
    tag: "Asset analytics",
    image: "/images/v2/bridge.jpg",
    href: "/solutions/asset-intelligence",
  },
  {
    title: "Bespoke Solutions",
    description: "Purpose-built software and integrations designed around your organisation.",
    tag: "Systems integration",
    image: "/images/v2/software-layers.jpg",
    href: "/solutions/bespoke-solutions",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Our Products" }]} />

      <PageHero
        title="Our Products"
        description="Adaptable software and digital solutions built around your requirements."
        backgroundImage="/images/v2/dashboard-laptop.jpg"
      />

      <ContentSection
        eyebrow="Product portfolio"
        title="Technology that solves real operational problems"
      >
        <p className="max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted">
          Explore our three core solution areas. Each is designed around a distinct operational
          challenge.
        </p>
        <InsightCards items={PRODUCTS} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
