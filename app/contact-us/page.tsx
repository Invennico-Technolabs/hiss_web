import Header from "@/components/Header";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header variant="light" activeItem="Contact" />
      <ContactFormSection />
      <Footer />
    </div>
  );
}
