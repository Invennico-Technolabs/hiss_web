const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";

interface StrapiMedia {
  url: string;
}

interface BenefitItem {
  title: string;
  description: string;
}

interface InsightItem {
  title: string;
  description: string;
  href: string | null;
  image: StrapiMedia | null;
}

export interface HeroSectionData {
  title: string | null;
  descriptionLine1: string | null;
  descriptionLine2: string | null;
  backgroundImage: StrapiMedia | null;
  primaryCtaLabel: string | null;
  primaryCtaHref: string | null;
  secondaryCtaLabel: string | null;
  secondaryCtaHref: string | null;
}

export interface AboutSectionData {
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface ProblemsSectionData {
  eyebrow: string | null;
  title: string | null;
  problems: BenefitItem[];
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface CtaSectionData {
  heading: string | null;
  copy: string | null;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface TechnologySectionData {
  eyebrow: string | null;
  title: string | null;
  copy: string | null;
  image: StrapiMedia | null;
  buttonLabel: string | null;
  buttonHref: string | null;
}

export interface InsightsSectionData {
  eyebrow: string | null;
  title: string | null;
  insights: InsightItem[];
}

export interface HomePageData {
  hero: HeroSectionData | null;
  about: AboutSectionData | null;
  problems: ProblemsSectionData | null;
  cta: CtaSectionData | null;
  technology: TechnologySectionData | null;
  insights: InsightsSectionData | null;
}

export function resolveMediaUrl(media: StrapiMedia | null | undefined): string | undefined {
  if (!media) return undefined;
  return media.url.startsWith("http") ? media.url : `${STRAPI_URL}${media.url}`;
}

async function fetchSection<T>(path: string, query: string): Promise<T | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/${path}?${query}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function getHomePage(): Promise<HomePageData> {
  const [hero, about, problems, cta, technology, insights] = await Promise.all([
    fetchSection<HeroSectionData>("hero-section", "populate[backgroundImage]=true"),
    fetchSection<AboutSectionData>("about-section", ""),
    fetchSection<ProblemsSectionData>("problems-section", "populate[problems]=true"),
    fetchSection<CtaSectionData>("cta-section", ""),
    fetchSection<TechnologySectionData>("technology-section", "populate[image]=true"),
    fetchSection<InsightsSectionData>(
      "insights-section",
      "populate[insights][populate]=image"
    ),
  ]);

  return { hero, about, problems, cta, technology, insights };
}
