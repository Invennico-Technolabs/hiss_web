import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";
import ScenarioSection from "@/components/v2/ScenarioSection";
import ImageBand from "@/components/v2/ImageBand";
import ContentSection from "@/components/v2/ContentSection";
import BenefitsGrid from "@/components/v2/BenefitsGrid";
import CtaBand from "@/components/v2/CtaBand";
import SiteButton from "@/components/v2/SiteButton";
import Visual from "@/components/v2/Visual";
import ImageTrio from "@/components/v2/ImageTrio";
import TechSplitSection from "@/components/v2/TechSplitSection";
import Honeycomb from "@/components/v2/Honeycomb";
import TechBulletList from "@/components/v2/TechBulletList";
import { resolveMediaUrl, type ProductData } from "@/lib/cms";

function toRows(rows: ProductData["challengeRows"]) {
  return {
    items: rows.map((r) => r.item),
    examples: rows.map((r) => [r.exampleTitle, r.exampleDescription, r.exampleOutcome ?? undefined] as [string, string, string?]),
  };
}

export default function ProductPageContent({ product }: { product: ProductData }) {
  const challenge = toRows(product.challengeRows);
  const solution = toRows(product.solutionRows);
  const extra = toRows(product.extraRows);

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Products" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Our products", href: "/products" },
          { label: product.title },
        ]}
      />

      <PageHero
        eyebrow="HISS / Our products"
        title={product.title}
        description={product.tagline}
        backgroundImage={resolveMediaUrl(product.heroBackgroundImage)}
      />

      <SplitSection
        eyebrow="Overview"
        title={product.overviewTitle ?? ""}
        copy={product.overviewCopy ?? ""}
        action={<SiteButton href="/contact-us" label="Discuss your requirements" />}
        visual={
          <Visual
            src={resolveMediaUrl(product.overviewImage) ?? ""}
            alt=""
            tag="Product concept"
            contain={product.overviewImageContain}
          />
        }
      />

      <ScenarioSection
        label="The challenge"
        title="The operational problem"
        items={challenge.items}
        examples={challenge.examples}
        alt
      />

      <ImageBand
        title={product.bandTitle ?? ""}
        description={product.bandDescription ?? ""}
        visualSrc={resolveMediaUrl(product.bandImage) ?? ""}
        tag={product.bandTitle ?? ""}
        contain={product.bandImageContain}
      />

      <ScenarioSection
        label="Our solution"
        title="From information to action"
        items={solution.items}
        examples={solution.examples}
      />

      {product.technologyLayout === "honeycomb" ? (
        <section className="bg-hiss-light py-[65px]">
          <div className="mx-auto w-full max-w-[1240px] px-[5%]">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[65px]">
              <div>
                <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
                  Our technology
                </span>
                <h2 className="m-0 mb-5 text-[clamp(27px,3.6vw,43px)] font-[650] leading-[1.18] tracking-[-0.022em] text-hiss-ink">
                  Modular by design. Connected by intelligence.
                </h2>
                {(product.technologyIntroCopy ?? "").split("\n\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "max-w-[780px] text-[19px] leading-[1.5] text-hiss-muted"
                        : index === (product.technologyIntroCopy ?? "").split("\n\n").length - 1
                          ? "mt-5 font-bold text-hiss-ink"
                          : "mt-4 text-hiss-muted"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <Honeycomb />
            </div>

            <div className="mt-[30px] border-t border-hiss-line pt-[27px] sm:mt-[42px]">
              <h3 className="m-0 text-[22px] leading-[1.3] text-hiss-ink">
                Engineered around your operations
              </h3>
              <TechBulletList items={product.technologyItems} columns={2} />
            </div>
          </div>
        </section>
      ) : (
        <TechSplitSection
          visualSrc={resolveMediaUrl(product.technologyImage) ?? ""}
          tag="Technical illustration"
          items={product.technologyItems}
        />
      )}

      {product.extraTitle && (
        <>
          <SplitSection
            eyebrow={product.extraEyebrow ?? ""}
            title={product.extraTitle}
            copy={product.extraCopy ?? ""}
            extraCopy={product.extraSecondaryCopy ?? undefined}
            visual={<Visual src={resolveMediaUrl(product.extraImage) ?? ""} alt="" tag={product.extraTitle} />}
          />

          <ScenarioSection
            label="OPAS example"
            title="From railway data to verified outcomes"
            items={extra.items}
            examples={extra.examples}
            alt
          />

          <ContentSection eyebrow={product.extraGalleryEyebrow ?? ""} title={product.extraGalleryTitle ?? ""}>
            <ImageTrio
              items={product.extraGalleryItems.map((item) => ({
                src: resolveMediaUrl(item.image) ?? "",
                caption: item.caption,
              }))}
            />
          </ContentSection>
        </>
      )}

      <ContentSection eyebrow="Key benefits" title="Designed to improve operational decisions">
        <BenefitsGrid items={product.benefitItems} />
      </ContentSection>

      <CtaBand />

      <Footer />
    </main>
  );
}
