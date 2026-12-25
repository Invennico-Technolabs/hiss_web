const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";

export interface StrapiMedia {
  url: string;
}

export interface BenefitItem {
  title: string;
  description: string;
}

export interface InsightCardItem {
  title: string;
  description: string;
  href: string | null;
  image: StrapiMedia | null;
}

export interface ScenarioRow {
  item: string;
  exampleTitle: string;
  exampleDescription: string;
  exampleOutcome: string | null;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderData {
  navItems: NavLink[];
  productsLabel: string | null;
  productsItems: NavLink[];
  contactLabel: string | null;
  contactHref: string | null;
}

export interface FooterData {
  tagline: string | null;
  exploreLinks: NavLink[];
  touchLinks: NavLink[];
  legalLinks: NavLink[];
  companyLine: string | null;
}

export interface ServiceRow {
  label: string;
  codes: string | null;
  title: string;
  description: string;
}

export interface GalleryItem {
  image: StrapiMedia | null;
  caption: string;
}

// ---------------------------------------------------------------------
// Page sections (dynamic zone)
// ---------------------------------------------------------------------

export interface HeroSection {
  __component: "section.hero";
  title: string | null;
  descriptionLine1: string | null;
  descriptionLine2: string | null;
  backgroundImage: StrapiMedia | null;
  primaryCtaLabel: string | null;
  primaryCtaHref: string | null;
  secondaryCtaLabel: string | null;
  secondaryCtaHref: string | null;
}

export interface PageHeroSection {
  __component: "section.page-hero";
  eyebrow: string | null;
  title: string | null;
  description: string | null;
  backgroundImage: StrapiMedia | null;
}

export interface AboutSplitSection {
  __component: "section.about-split";
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface SplitSectionData {
  __component: "section.split";
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  image: StrapiMedia | null;
  imageContain: boolean;
  imageTag: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
  alt: boolean;
  reverse: boolean;
}

export interface TextSection {
  __component: "section.text";
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
  alt: boolean;
}

export interface BenefitsSection {
  __component: "section.benefits";
  eyebrow: string | null;
  title: string | null;
  items: BenefitItem[];
  alt: boolean;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface CtaBandSection {
  __component: "section.cta-band";
  heading: string | null;
  copy: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface InsightsGridSection {
  __component: "section.insights-grid";
  eyebrow: string | null;
  title: string | null;
  items: InsightCardItem[];
}

export interface ServiceTableSection {
  __component: "section.service-table";
  eyebrow: string | null;
  title: string | null;
  rows: ServiceRow[];
}

export interface ContactCardSection {
  __component: "section.contact-card";
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  email: string | null;
  cardDescription: string | null;
}

export type PageSection =
  | HeroSection
  | PageHeroSection
  | AboutSplitSection
  | SplitSectionData
  | TextSection
  | BenefitsSection
  | CtaBandSection
  | InsightsGridSection
  | ServiceTableSection
  | ContactCardSection;

export interface PageData {
  slug: string;
  title: string;
  sections: PageSection[];
}

// ---------------------------------------------------------------------
// Product / Insight collection types
// ---------------------------------------------------------------------

export interface ProductData {
  slug: string;
  title: string;
  tagline: string;
  heroBackgroundImage: StrapiMedia | null;
  cardImage: StrapiMedia | null;
  cardTag: string | null;
  overviewTitle: string | null;
  overviewCopy: string | null;
  overviewImage: StrapiMedia | null;
  overviewImageContain: boolean;
  challengeRows: ScenarioRow[];
  bandTitle: string | null;
  bandDescription: string | null;
  bandImage: StrapiMedia | null;
  bandImageContain: boolean;
  solutionRows: ScenarioRow[];
  technologyLayout: "bullets" | "honeycomb";
  technologyIntroCopy: string | null;
  technologyImage: StrapiMedia | null;
  technologyItems: BenefitItem[];
  benefitItems: BenefitItem[];
  extraEyebrow: string | null;
  extraTitle: string | null;
  extraCopy: string | null;
  extraSecondaryCopy: string | null;
  extraImage: StrapiMedia | null;
  extraRows: ScenarioRow[];
  extraGalleryEyebrow: string | null;
  extraGalleryTitle: string | null;
  extraGalleryItems: GalleryItem[];
}

export interface InsightData {
  slug: string;
  title: string;
  description: string;
  image: StrapiMedia | null;
  imageContain: boolean;
  body: string;
}

export function resolveMediaUrl(media: StrapiMedia | null | undefined): string | undefined {
  if (!media) return undefined;
  return media.url.startsWith("http") ? media.url : `${STRAPI_URL}${media.url}`;
}

const PAGE_POPULATE = [
  "populate[sections][on][section.hero][populate]=backgroundImage",
  "populate[sections][on][section.page-hero][populate]=backgroundImage",
  "populate[sections][on][section.about-split]=true",
  "populate[sections][on][section.split][populate]=image",
  "populate[sections][on][section.text]=true",
  "populate[sections][on][section.benefits][populate]=items",
  "populate[sections][on][section.cta-band]=true",
  "populate[sections][on][section.insights-grid][populate][items][populate]=image",
  "populate[sections][on][section.service-table][populate]=rows",
  "populate[sections][on][section.contact-card]=true",
].join("&");

export async function getPage(slug: string): Promise<PageData | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/pages?filters[slug][$eq]=${encodeURIComponent(slug)}&${PAGE_POPULATE}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data?.[0] ?? null;
  } catch {
    return null;
  }
}

export function findSection<T extends PageSection["__component"]>(
  page: PageData | null,
  component: T
): Extract<PageSection, { __component: T }> | undefined {
  return page?.sections.find((s) => s.__component === component) as
    | Extract<PageSection, { __component: T }>
    | undefined;
}

export function findAllSections<T extends PageSection["__component"]>(
  page: PageData | null,
  component: T
): Extract<PageSection, { __component: T }>[] {
  return (page?.sections.filter((s) => s.__component === component) ?? []) as Extract<
    PageSection,
    { __component: T }
  >[];
}

const PRODUCT_POPULATE = [
  "populate[heroBackgroundImage]=true",
  "populate[cardImage]=true",
  "populate[overviewImage]=true",
  "populate[challengeRows]=true",
  "populate[bandImage]=true",
  "populate[solutionRows]=true",
  "populate[technologyImage]=true",
  "populate[technologyItems]=true",
  "populate[benefitItems]=true",
  "populate[extraImage]=true",
  "populate[extraRows]=true",
  "populate[extraGalleryItems][populate]=image",
].join("&");

export async function getAllProducts(): Promise<ProductData[]> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/products?${PRODUCT_POPULATE}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<ProductData | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/products?filters[slug][$eq]=${encodeURIComponent(slug)}&${PRODUCT_POPULATE}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAllInsights(): Promise<InsightData[]> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/insights?populate[image]=true`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function getInsightBySlug(slug: string): Promise<InsightData | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/insights?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[image]=true`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function getHeader(): Promise<HeaderData | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/header?populate[navItems]=true&populate[productsItems]=true`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function getFooter(): Promise<FooterData | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/footer?populate[exploreLinks]=true&populate[touchLinks]=true&populate[legalLinks]=true`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export interface LegalPageData {
  slug: string;
  title: string;
  heroDescription: string | null;
  lastUpdated: string | null;
  body: string;
}

export async function getLegalPageBySlug(slug: string): Promise<LegalPageData | null> {
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/legal-pages?filters[slug][$eq]=${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json.data?.[0] ?? null;
  } catch {
    return null;
  }
}
