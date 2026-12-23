import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import LegalContent from "@/components/v2/LegalContent";

const COOKIES = [
  {
    name: "__cf_bm",
    setBy: "Cloudflare, our security provider",
    purpose: "Tells genuine visitors apart from automated attacks",
    lasts: "30 minutes",
  },
  {
    name: "payload-token",
    setBy: "HISS",
    purpose: "Keeps HISS staff signed in to the content management system. Never set for ordinary visitors",
    lasts: "Until sign-out, up to 2 hours",
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header activeItem="Cookies" />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Cookie policy" }]} />
      <PageHero
        title="Cookie policy"
        description="hisstech.co uses only the cookies it needs to work securely. No advertising or tracking cookies, and no cookie banner."
      />
      <LegalContent>
        <p className="text-sm text-hiss-muted">Last updated: 23 December 2026</p>

        <h2>Our approach</h2>
        <p>
          This website uses only the cookies it needs to work securely. We do not use advertising or
          tracking cookies, and we do not share your browsing with advertisers. That is why you do not
          see a cookie banner when you visit.
        </p>

        <h2>What cookies are</h2>
        <p>
          Cookies are small text files a website stores on your device. Similar technologies, such as
          local storage, work in the same way, and this policy covers them too.
        </p>

        <h2>Cookies we use</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-hiss-line">
                <th className="py-2 pr-4 font-semibold text-hiss-ink">Cookie</th>
                <th className="py-2 pr-4 font-semibold text-hiss-ink">Set by</th>
                <th className="py-2 pr-4 font-semibold text-hiss-ink">Purpose</th>
                <th className="py-2 font-semibold text-hiss-ink">Lasts</th>
              </tr>
            </thead>
            <tbody>
              {COOKIES.map((cookie) => (
                <tr key={cookie.name} className="border-b border-hiss-line align-top">
                  <td className="py-3 pr-4 font-mono text-[14px] text-hiss-ink">{cookie.name}</td>
                  <td className="py-3 pr-4 text-hiss-muted">{cookie.setBy}</td>
                  <td className="py-3 pr-4 text-hiss-muted">{cookie.purpose}</td>
                  <td className="py-3 text-hiss-muted">{cookie.lasts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Analytics</h2>
        <p>
          We do not use analytics cookies. If we measure visitor numbers, we do so without cookies and
          without identifying individual visitors.
        </p>

        <h2>Managing cookies</h2>
        <p>
          You can block or delete cookies in your browser settings. If you block the security cookie,
          parts of the site may not load.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about cookies: <a href="mailto:enquiries@hisstech.co">enquiries@hisstech.co</a>.
        </p>
      </LegalContent>
      <Footer />
    </main>
  );
}
