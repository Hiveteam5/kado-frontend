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
      <p className="rounded-3xl bg-white p-8 text-center text-soft">
        ما في هدايا بهاد القسم حالياً.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id} className="flex">
          <div className="flex w-full flex-col">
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