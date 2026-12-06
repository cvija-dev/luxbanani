import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/product";

interface Props {
  products: Product[];
  layout?: "vertical" | "horizontal";
  theme?: "light" | "dark";
}

export function ProductGrid({ products, layout = "vertical", theme = "light" }: Props) {
  const cols =
    layout === "horizontal"
      ? "grid-cols-1 md:grid-cols-2 gap-gutter-xl"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg";
  return (
    <div className={`grid items-stretch ${cols}`}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} layout={layout} theme={theme} priority={i < 2} />
      ))}
    </div>
  );
}
