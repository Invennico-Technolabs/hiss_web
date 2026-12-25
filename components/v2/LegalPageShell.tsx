import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/v2/PageHero";
import Breadcrumb from "@/components/v2/Breadcrumb";
import LegalContent from "@/components/v2/LegalContent";
import { getLegalPageBySlug } from "@/lib/cms";

interface LegalPageShellProps {
  slug: string;
  activeItem: string;
  breadcrumbLabel: string;
  defaultTitle: string;
  defaultDescription: string;
  fallback: ReactNode;
}

function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function LegalPageShell({
  slug,
  activeItem,
  breadcrumbLabel,
  defaultTitle,
  defaultDescription,
  fallback,
}: LegalPageShellProps) {
  const legalPage = await getLegalPageBySlug(slug);

  return (
    <main className="min-h-screen bg-white">
      <Header activeItem={activeItem} />
      <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: breadcrumbLabel }]} />

      <PageHero
        title={legalPage?.title ?? defaultTitle}
        description={legalPage?.heroDescription ?? defaultDescription}
      />

      <LegalContent>
        {legalPage ? (
          <>
            {legalPage.lastUpdated && (
              <p className="text-sm text-hiss-muted">Last updated: {formatDate(legalPage.lastUpdated)}</p>
            )}
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{legalPage.body}</ReactMarkdown>
          </>
        ) : (
          fallback
        )}
      </LegalContent>

      <Footer />
    </main>
  );
}
