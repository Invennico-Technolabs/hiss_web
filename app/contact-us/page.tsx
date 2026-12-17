import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// Light blue glow at both edges, soft vertical bands, fading to white in the centre.
const CONTACT_BACKGROUND = [
  "linear-gradient(to right, rgba(140,212,255,0.6) 0%, rgba(190,231,255,0.3) 2.5%, rgba(255,255,255,0) 8%, rgba(255,255,255,0) 92%, rgba(190,231,255,0.3) 97.5%, rgba(140,212,255,0.6) 100%)",
  "radial-gradient(ellipse 48% 75% at 50% 72%, #ffffff 45%, rgba(255,255,255,0) 100%)",
  "repeating-linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 2.2%, rgba(255,255,255,0) 4.5%)",
  "linear-gradient(to bottom, #EAF7FF 0%, #F6FBFF 45%, #F6FBFF 100%)",
].join(", ");

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div
        className="flex min-h-screen flex-col"
        style={{ backgroundImage: CONTACT_BACKGROUND }}
      >
        <Header variant="light" activeItem="Contact" />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}
