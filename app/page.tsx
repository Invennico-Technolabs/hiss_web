import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import ApproachSection from "@/components/ApproachSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ProductsSection />
      <ApproachSection />
      <ProcessSection />
      <ServicesSection />
      <CaseStudiesSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
