import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ContentSection from "@/components/v2/ContentSection";
import InsightCards from "@/components/v2/InsightCards";
import CtaBand from "@/components/v2/CtaBand";
import { getPage, findSection, getAllProducts, resolveMediaUrl } from "@/lib/cms";

const DEFAULT_PRODUCTS = [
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

export default async function ProductsPage() {
  const [page, products] = await Promise.all([getPage("products"), getAllProducts()]);

  const hero = findSection(page, "section.page-hero");
  const intro = findSection(page, "section.text");
  const cta = findSection(page, "section.cta-band");

  const cards =
    products.length > 0
      ? products.map((product) => ({
          title: product.title,
          description: product.tagline,
          tag: product.cardTag ?? product.title,
          image: resolveMediaUrl(product.cardImage) ?? "/images/v2/yard.jpg",
          href: `/solutions/${product.slug}`,
        }))
      : DEFAULT_PRODUCTS;

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Our Products" }]} />

      <PageHero
        title={hero?.title ?? "Our Products"}
        description={hero?.description ?? "Adaptable software and digital solutions built around your requirements."}
        backgroundImage={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/dashboard-laptop.jpg"}
      />

      <ContentSection eyebrow={intro?.eyebrow ?? "Product portfolio"} title={intro?.title ?? "Technology that solves real operational problems"}>
        <p className="max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted">
          {intro?.copy ??
            "Explore our three core solution areas. Each is designed around a distinct operational challenge."}
        </p>
        <InsightCards items={cards} />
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
