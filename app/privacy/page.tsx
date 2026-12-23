import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import LegalContent from "@/components/v2/LegalContent";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Privacy" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} />
      <PageHero
        title="Privacy policy"
        description="How Heavy Industry Safety Solutions Ltd collects, uses and protects personal data on hisstech.co."
      />
      <LegalContent>
        <p className="text-sm text-hiss-muted">Last updated: 23 December 2026</p>

        <h2>Who we are</h2>
        <p>
          This website, hisstech.co, is run by Heavy Industry Safety Solutions Ltd (&ldquo;HISS&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered in England and Wales under company
          number 17352223, with its registered office at Leeds, United Kingdom. We are the controller
          of the personal data described in this policy.
        </p>
        <p>
          If you have any questions about this policy or how we use your data, email{" "}
          <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a>.
        </p>

        <h2>The personal data we collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            When you email us: your name, email address, job title, organisation and anything else you
            choose to include.
          </li>
          <li>
            When we contact you about our services: business contact details we obtain from you, from
            your organisation, or from public professional sources such as company websites and
            LinkedIn.
          </li>
          <li>
            When you visit the website: technical information such as your IP address, browser type and
            the pages you request. Our hosting and security providers record this automatically to keep
            the site running and protect it from attack.
          </li>
          <li>
            If you are given access to our content management system: your name, work email address and
            a record of the changes you make.
          </li>
        </ul>
        <p>
          We do not ask for, and ask you not to send us, sensitive personal data such as health
          information.
        </p>

        <h2>How we use it, and our lawful basis</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-hiss-line">
                <th className="py-2 pr-4 font-semibold text-hiss-ink">Purpose</th>
                <th className="py-2 font-semibold text-hiss-ink">Lawful basis</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Replying to your enquiry and discussing your requirements",
                  "Legitimate interests (responding to business enquiries), or steps before entering a contract",
                ],
                [
                  "Contacting business prospects about services relevant to their role",
                  "Legitimate interests (developing our business)",
                ],
                [
                  "Providing services under a contract with your organisation",
                  "Contract, or legitimate interests where the contract is with your employer",
                ],
                [
                  "Running, securing and improving the website",
                  "Legitimate interests (keeping the site available and secure)",
                ],
                [
                  "Managing access to our content management system",
                  "Legitimate interests (controlling who can edit our website)",
                ],
                ["Meeting legal, tax and accounting obligations", "Legal obligation"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-hiss-line align-top">
                  <td className="py-3 pr-4 text-hiss-muted">{row[0]}</td>
                  <td className="py-3 text-hiss-muted">{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          You can object at any time to us using your data for business development, and we will stop.
        </p>

        <h2>Who we share it with</h2>
        <p>
          We do not sell your personal data. We share it only with service providers who help us run our
          business and this website, such as our website hosting and security provider (Cloudflare and
          our website host) and our email providers (Google Workspace and Zoho Mail). They may only use
          it to provide their services to us. We may also share data with professional advisers, or
          where the law requires it.
        </p>

        <h2>International transfers</h2>
        <p>
          Some of our providers may store or access personal data from outside the UK. Where that
          happens, we make sure appropriate safeguards are in place, such as a UK adequacy regulation or
          the UK International Data Transfer Agreement or Addendum.
        </p>

        <h2>How long we keep it</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Enquiry emails and related correspondence: two years from our last contact, unless they lead
            to a contract.
          </li>
          <li>Contract and accounting records: six years after the end of the financial year they relate to.</li>
          <li>Website technical logs: for a limited period set by our hosting and security providers.</li>
        </ul>

        <h2>How we protect it</h2>
        <p>
          We use access controls, encryption in transit and reputable providers to protect personal
          data. Only people who need it for their work can access it.
        </p>

        <h2>Your rights</h2>
        <p>You have the right to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>ask for a copy of the personal data we hold about you</li>
          <li>ask us to correct data that is wrong or incomplete</li>
          <li>ask us to delete your data, or to restrict how we use it</li>
          <li>object to our use of your data, including for business development</li>
          <li>ask us to transfer data you gave us to another organisation, where that applies</li>
        </ul>
        <p>
          To use any of these rights, email <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a>.
          We will reply within one month.
        </p>

        <h2>Complaints</h2>
        <p>
          If you are unhappy with how we have handled your data, please contact us first at{" "}
          <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a> so we can try to put it right.
          We will acknowledge your complaint within 30 days. You can also complain to the Information
          Commissioner&rsquo;s Office at{" "}
          <a href="https://ico.org.uk/make-a-complaint" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint
          </a>{" "}
          or on 0303 123 1113.
        </p>

        <h2>Cookies</h2>
        <p>
          See our <a href="/cookies">Cookie policy</a>.
        </p>

        <h2>Changes to this policy</h2>
        <p>We will update this page if the way we use personal data changes, and change the date at the top.</p>
      </LegalContent>
      <Footer />
    </main>
  );
}
