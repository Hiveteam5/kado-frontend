import { ProductCard } from "@/components/home/ProductCard";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";
import { useRelatedProducts } from "@/hooks/useRelatedProducts";

interface RelatedProductsProps {
  categoryId: number;
  excludeId: number;
}

export function RelatedProducts({
  categoryId,
  excludeId,
}: RelatedProductsProps) {
  const { addItem } = useCart();
  const { toggle, markFavorites } = useFavorites();
  const { data: products } = useRelatedProducts(categoryId, excludeId);

  // ما بنعطّل الصفحة: لو لسا بيحمّل أو صار خطأ أو ما في منتجات مشابهة، ما بنعرض القسم
  if (!products || products.length === 0) return null;

  const handleAdd = (id: number) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      quantity: 1,
      note: "",
    });
  };

  const handleFavorite = (id: number) => {
    const product = products.find((item) => item.id === id);
    if (product) toggle(product);
  };

  return (
    <section aria-labelledby="related-title" className="mt-6 flex flex-col gap-5">
      <h2
        id="related-title"
        className="font-display text-2xl text-ribbon md:text-3xl"
      >
        ممكن يعجبك كمان
      </h2>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {markFavorites(products).map((product) => (
          <li key={product.id}>
            <ProductCard
              product={product}
              onAdd={handleAdd}
              onToggleFavorite={handleFavorite}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}