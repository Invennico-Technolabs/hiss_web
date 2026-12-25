import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ArticleBody from "@/components/v2/ArticleBody";
import CtaBand from "@/components/v2/CtaBand";
import { getInsightBySlug, resolveMediaUrl } from "@/lib/cms";

export default async function ArticleRoute({ slug }: { slug: string }) {
  const insight = await getInsightBySlug(slug);

  if (!insight) {
    return (
      <main className="min-h-screen bg-white">
        <Header activeItem="Insights" />
        <div className="mx-auto max-w-[1240px] px-[5%] py-24 text-center text-hiss-muted">
          This page's content is temporarily unavailable.
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Insights" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: insight.title },
        ]}
      />

      <PageHero
        title={insight.title}
        description={insight.description}
        backgroundImage={resolveMediaUrl(insight.image)}
      />

      <ArticleBody copy={insight.body} />

      <CtaBand />

      <Footer />
    </main>
  );
}
