import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import ApproachSection from "@/components/ApproachSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection, {
  type CaseStudy,
} from "@/components/CaseStudiesSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const CASE_STUDY_EXAMPLES: CaseStudy[] = [
  {
    title: "Machine Performance Intelligence",
    image: "/images/case-studies-hero/img-1.png",
    alt: "Machine Performance Intelligence case study",
    cardBg: "bg-[#E8EEF4]",
    imageFirst: true,
  },
  {
    title: "Smart Mapping & Operational Visibility",
    image: "/images/case-studies-hero/img-3-clean.png",
    alt: "Smart Mapping & Operational Visibility case study",
    cardBg: "bg-[#F7ECF2]",
    imageFirst: false,
  },
  {
    title: "Environmental Intelligence & Sand Mitigation",
    image: "/images/case-studies-hero/img-2.png",
    alt: "Environmental Intelligence & Sand Mitigation case study",
    cardBg: "bg-[#F3F0DF]",
    imageFirst: true,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ProductsSection />
      <ApproachSection />
      <ProcessSection />
      <ServicesSection />
      <CaseStudiesSection studies={CASE_STUDY_EXAMPLES} />
      <CtaSection />
      <Footer />
    </main>
  );
}
