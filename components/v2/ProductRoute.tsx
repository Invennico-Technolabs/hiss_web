import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductPageContent from "@/components/v2/ProductPageContent";
import { getProductBySlug } from "@/lib/cms";

export default async function ProductRoute({ slug }: { slug: string }) {
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <Header activeItem="Products" />
        <div className="mx-auto max-w-[1240px] px-[5%] py-24 text-center text-hiss-muted">
          This page's content is temporarily unavailable.
        </div>
        <Footer />
      </main>
    );
  }

  return <ProductPageContent product={product} />;
}
