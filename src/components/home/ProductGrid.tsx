import { ProductCard } from "@/components/home/ProductCard";
import type { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
  topSellerIds?: number[];
  onToggleFavorite?: (id: number) => void;
  onAdd?: (id: number) => void;
}

export function ProductGrid({
  products,
  topSellerIds = [],
  onToggleFavorite,
  onAdd,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="kado-card-glow rounded-3xl border border-blush/80 bg-white p-8 text-center">
        <p className="text-base font-medium text-soft">
          ما في هدايا بهاد القسم حالياً.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <li key={product.id} className="h-full">
          <div className="h-full">
            <ProductCard
              product={product}
              topSeller={topSellerIds.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAdd={onAdd}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}