import HeaderClient from "@/components/HeaderClient";
import { getHeader } from "@/lib/cms";

const DEFAULT_NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Technology", href: "/technology" },
  { label: "Insights", href: "/insights" },
];

const DEFAULT_PRODUCT_ITEMS = [
  { label: "Human Performance Engine", href: "/solutions/intelligent-planning" },
  { label: "Asset Intelligence", href: "/solutions/asset-intelligence" },
  { label: "Bespoke Solutions", href: "/solutions/bespoke-solutions" },
];

interface HeaderProps {
  activeItem?: string;
  /** @deprecated header is always light now; kept for pages not yet migrated to v2 */
  variant?: "dark" | "light";
  /** @deprecated header is always sticky now; kept for pages not yet migrated to v2 */
  stickyOnScroll?: boolean;
}

export default async function Header({ activeItem }: HeaderProps) {
  const header = await getHeader();

  return (
    <HeaderClient
      activeItem={activeItem}
      navItems={header?.navItems && header.navItems.length > 0 ? header.navItems : DEFAULT_NAV_ITEMS}
      productsLabel={header?.productsLabel ?? "Our Products"}
      productsItems={
        header?.productsItems && header.productsItems.length > 0 ? header.productsItems : DEFAULT_PRODUCT_ITEMS
      }
      contactLabel={header?.contactLabel ?? "Contact us"}
      contactHref={header?.contactHref ?? "/contact-us"}
    />
  );
}
