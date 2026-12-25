import Image from "next/image";
import Link from "next/link";
import { getFooter } from "@/lib/cms";

const DEFAULT_EXPLORE_LINKS = [
  { label: "About us", href: "/about" },
  { label: "Our products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our technology", href: "/technology" },
  { label: "Insights", href: "/insights" },
];

const DEFAULT_TOUCH_LINKS = [
  { label: "Contact our team", href: "/contact-us" },
  { label: "enquiries@hisstech.co", href: "mailto:enquiries@hisstech.co" },
  { label: "Human Performance Engine", href: "/solutions/intelligent-planning" },
  { label: "Asset Intelligence", href: "/solutions/asset-intelligence" },
  { label: "Bespoke Solutions", href: "/solutions/bespoke-solutions" },
];

const DEFAULT_LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Terms", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const DEFAULT_COMPANY_LINE =
  "© 2026 Heavy Industry Safety Solutions Ltd · Registered in England and Wales, company no. 17352223 · Registered office: Leeds, United Kingdom";

export default async function Footer() {
  const footer = await getFooter();

  const exploreLinks =
    footer?.exploreLinks && footer.exploreLinks.length > 0 ? footer.exploreLinks : DEFAULT_EXPLORE_LINKS;
  const touchLinks = footer?.touchLinks && footer.touchLinks.length > 0 ? footer.touchLinks : DEFAULT_TOUCH_LINKS;
  const legalLinks = footer?.legalLinks && footer.legalLinks.length > 0 ? footer.legalLinks : DEFAULT_LEGAL_LINKS;

  return (
    <footer className="bg-hiss-navy pb-[20px] pt-[55px] text-[#c2cfdb]">
      <div className="mx-auto w-full max-w-[1240px] px-[5%]">
        <div className="grid grid-cols-1 gap-[35px] sm:[grid-template-columns:1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex" aria-label="HISS home">
              <Image
                src="/images/v2/hiss-logo.svg"
                alt="HISS"
                width={178}
                height={28}
                className="invert"
                style={{ width: "178px", height: "auto" }}
              />
            </Link>
            <p className="mt-4 text-base">{footer?.tagline ?? "Software and digital systems, designed around you."}</p>
          </div>

          <div>
            <h3 className="m-0 text-[15px] font-bold text-white">Explore HISS</h3>
            {exploreLinks.map((link) => (
              <Link key={link.label} href={link.href} className="my-[7px] block text-[14px] hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <h3 className="m-0 text-[15px] font-bold text-white">Get in touch</h3>
            {touchLinks.map((link) => (
              <Link key={link.label} href={link.href} className="my-[7px] block text-[14px] hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-[35px] flex flex-col gap-3 border-t border-white/20 pt-[18px] text-[12px]">
          <span>{footer?.companyLine ?? DEFAULT_COMPANY_LINE}</span>
          <span className="flex flex-wrap gap-4">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
