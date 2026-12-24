import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ArticleBody from "@/components/v2/ArticleBody";
import CtaBand from "@/components/v2/CtaBand";

export default function PlanningAroundHumanPerformancePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Insights" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Planning around human performance" },
        ]}
      />

      <PageHero
        title="Planning around human performance"
        description="Connecting workforce capability with operational demand."
        backgroundImage="/images/v2/yard.jpg"
      />

      <ArticleBody copy="Workforce availability alone does not establish suitability. Competency, fatigue, task requirements and operational context can all inform planning, with appropriate human oversight." />

      <CtaBand />

      <Footer />
    </main>
  );
}
