import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductCard } from "@/components/home/ProductCard";
import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";

export function FavoritesPage() {
  const { addItem } = useCart();
  const { favorites, isLoading, isError, refetch, toggle } = useFavorites();

  const handleAdd = (id: number) => {
    const product = favorites.find((item) => item.id === id);
    if (!product) return;
    addItem({ productId: id, name: product.name, quantity: 1, note: "" });
  };

  const handleToggle = (id: number) => {
    const product = favorites.find((item) => item.id === id);
    if (product) toggle(product);
  };

  return (
    <section aria-labelledby="favorites-title" className="flex flex-col gap-6">
      <h1
        id="favorites-title"
        className="font-display text-3xl text-ribbon md:text-4xl"
      >
        المفضلة
      </h1>

      {isLoading ? (
        <p className="rounded-3xl bg-white p-8 text-center text-soft">
          جاري تحميل المفضلة...
        </p>
      ) : isError ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center">
          <p className="text-cocoa">تعذّر تحميل المفضلة</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="h-12 rounded-full border-2 border-ribbon px-8 font-bold text-ribbon"
          >
            جرّب مرة ثانية
          </button>
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-white p-10 text-center">
          <Heart className="size-10 text-ribbon" aria-hidden="true" />
          <p className="font-bold text-cocoa">ما في هدايا بالمفضلة لسا</p>
          <p className="text-soft">اضغط على القلب بأي هدية وبتنحفظ هون.</p>
          <Link
            to="/"
            className="inline-flex h-12 items-center rounded-full bg-ribbon px-8 font-bold text-white transition-colors hover:bg-cocoa"
          >
            تصفّح الهدايا
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {favorites.map((product) => (
            <li key={product.id} className="h-full">
              <ProductCard
                product={product}
                onAdd={handleAdd}
                onToggleFavorite={handleToggle}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}