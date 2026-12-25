import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import SplitSection from "@/components/v2/SplitSection";
import { getPage, findSection, resolveMediaUrl } from "@/lib/cms";

function ContactCard({ email, description }: { email: string; description: string }) {
  return (
    <div className="border-t-[3px] border-hiss-blue bg-hiss-light p-8">
      <span className="mb-3 block text-[12px] font-bold uppercase tracking-[0.14em] text-hiss-blue">
        Email us
      </span>
      <a
        href={`mailto:${email}`}
        className="mb-[14px] mt-[6px] block break-words text-[clamp(22px,3vw,30px)] font-bold text-hiss-blue"
      >
        {email}
      </a>
      <p className="m-0 text-hiss-muted">{description}</p>
    </div>
  );
}

export default async function ContactUsPage() {
  const page = await getPage("contact");

  const hero = findSection(page, "section.page-hero");
  const details = findSection(page, "section.contact-card");

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Contact" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

      <PageHero
        title={hero?.title ?? "Contact Us"}
        description={hero?.description ?? "Tell us about your operational challenge."}
        backgroundImage={resolveMediaUrl(hero?.backgroundImage) ?? "/images/v2/bridge.jpg"}
      />

      <SplitSection
        eyebrow={details?.eyebrow ?? "Get in touch"}
        title={details?.title ?? "Let's talk about your requirements."}
        copy={
          details?.copy ??
          "Whether you are exploring one of our products, looking for a bespoke application or need specialist support, we would welcome a conversation."
        }
        visual={
          <ContactCard
            email={details?.email ?? "enquiries@hisstech.co"}
            description={
              details?.cardDescription ??
              "Tell us a little about your organisation and the challenge you are looking to solve, and the right person will get back to you."
            }
          />
        }
        leadCopy={false}
      />

      <Footer />
    </main>
  );
}
