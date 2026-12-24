import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ArticleBody from "@/components/v2/ArticleBody";
import CtaBand from "@/components/v2/CtaBand";

export default function LessMaintenanceBetterPerformancePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Insights" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Less maintenance, better performance" },
        ]}
      />

      <PageHero
        title="Less maintenance, better performance"
        description="How measurement and verification can support smarter interventions."
        backgroundImage="/images/v2/tamper.jpg"
      />

      <ArticleBody copy="A maintenance intervention is only as valuable as its outcome. Comparing measurements before and after work, alongside design targets, can help teams understand quality and inform future decisions." />

      <CtaBand />

      <Footer />
    </main>
  );
}
