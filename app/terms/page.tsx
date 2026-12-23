import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import LegalContent from "@/components/v2/LegalContent";

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Terms" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Terms of use" }]} />
      <PageHero
        title="Terms of use"
        description="The terms that apply to your use of hisstech.co."
      />
      <LegalContent>
        <p className="text-sm text-hiss-muted">Last updated: 23 December 2026</p>

        <h2>About these terms</h2>
        <p>
          These terms apply to your use of hisstech.co. The site is run by Heavy Industry Safety
          Solutions Ltd (&ldquo;HISS&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), registered in England
          and Wales, company number 17352223, registered office Leeds, United Kingdom. By using the site,
          you agree to these terms. If you do not agree, please do not use it.
        </p>
        <p>
          These terms cover the website only. Any products or services we supply are governed by a
          separate written agreement.
        </p>

        <h2>Using the site</h2>
        <p>You may view, download and print pages for your own business or personal reference. You must not:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>use the site in any way that breaks the law</li>
          <li>try to gain unauthorised access to the site, its servers or our content management system</li>
          <li>introduce viruses or other harmful material</li>
          <li>copy or scrape the site&rsquo;s content in bulk</li>
        </ul>

        <h2>Intellectual property</h2>
        <p>
          We, or our licensors, own the content, design, software, images and trade marks on this site.
          You may not copy, adapt or republish them without our written permission, except as allowed
          above. Nothing on this site grants you a licence to our products or software.
        </p>

        <h2>Information on the site</h2>
        <p>
          The site is for general information about HISS and our products and services. It is not
          professional, engineering or safety advice, and it is not an offer to supply anything. See our{" "}
          <a href="/disclaimer">Disclaimer</a> for more detail. We aim to keep the site accurate and
          available but do not guarantee that it will be.
        </p>

        <h2>Other websites</h2>
        <p>
          Links to other websites are provided for convenience. We have no control over them and are not
          responsible for their content.
        </p>

        <h2>Our liability</h2>
        <p>
          To the extent the law allows, we are not liable for any loss or damage arising from your use
          of, or inability to use, the site or anything on it, including loss of profit, business, data
          or opportunity, or any indirect loss.
        </p>
        <p>
          Nothing in these terms limits our liability for death or personal injury caused by our
          negligence, for fraud or fraudulent misrepresentation, or for anything else the law does not
          allow us to exclude.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms from time to time. The version on this page when you use the site applies.</p>

        <h2>Law and jurisdiction</h2>
        <p>
          These terms are governed by the law of England and Wales, and the courts of England and Wales
          have exclusive jurisdiction over any dispute arising from them.
        </p>

        <h2>Contact</h2>
        <p>
          <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a>
        </p>
      </LegalContent>
      <Footer />
    </main>
  );
}
