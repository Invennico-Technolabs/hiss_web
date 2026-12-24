import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";

function ContactCard() {
  return (
    <div className="border-t-[3px] border-hiss-blue bg-hiss-light p-8">
      <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
        Email us
      </span>
      <a
        href="mailto:enquiries@hisstech.co"
        className="mb-[14px] mt-[6px] block break-words text-[clamp(22px,3vw,30px)] font-bold text-hiss-blue"
      >
        enquiries@hisstech.co
      </a>
      <p className="m-0 text-hiss-muted">
        Tell us a little about your organisation and the challenge you are looking to solve, and
        the right person will get back to you.
      </p>
    </div>
  );
}

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Contact" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

      <PageHero
        title="Contact Us"
        description="Tell us about your operational challenge."
        backgroundImage="/images/v2/bridge.jpg"
      />

      <SplitSection
        eyebrow="Get in touch"
        title="Let's talk about your requirements."
        copy="Whether you are exploring one of our products, looking for a bespoke application or need specialist support, we would welcome a conversation."
        visual={<ContactCard />}
        leadCopy={false}
      />

      <Footer />
    </main>
  );
}
