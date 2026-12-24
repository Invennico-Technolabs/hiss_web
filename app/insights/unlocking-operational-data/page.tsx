import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import ArticleBody from "@/components/v2/ArticleBody";
import CtaBand from "@/components/v2/CtaBand";

export default function UnlockingOperationalDataPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Insights" />
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Unlocking operational data" },
        ]}
      />

      <PageHero
        title="Unlocking operational data"
        description="Why existing operational data is an untapped resource."
        backgroundImage="/images/v2/highway.jpg"
      />

      <ArticleBody copy="Organisations often collect more information than they can readily use. Bringing existing data into a common environment can reduce manual interpretation and make operational performance more transparent." />

      <CtaBand />

      <Footer />
    </main>
  );
}
