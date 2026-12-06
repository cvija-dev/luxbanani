import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductBySlug, products } from "@/data/products";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Proizvod nije pronađen" };
  return {
    title: `${product.name} — ${product.brand}`,
    description: product.shortDescription,
    openGraph: { title: `${product.name} — LUX BANANI`, description: product.shortDescription, images: [product.image] },
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && (p.gender === product.gender || p.family === product.family))
    .slice(0, 4);

  return (
    <>
      <ProductDetails product={product} />
      {related.length > 0 && (
        <section className="bg-light-surface-container-low border-t border-light-outline-variant">
          <div className="max-w-[1280px] mx-auto w-full px-5 md:px-page-margin py-12 md:py-section">
            <span className="font-label text-label-sm uppercase text-light-secondary">Možda će vam se svideti</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md mt-1 mb-gutter-xl">Slični parfemi</h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
