import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CategoryChips } from "@/components/home/CategoryChips";
import { DeliveredMessages } from "@/components/home/DeliveredMessages";
import { HeroBanner } from "@/components/home/HeroBanner";
import { LoadMore } from "@/components/home/LoadMore";
import { MobileHeroCard } from "@/components/home/MobileHeroCard";
import { PriceFilter, type PriceRange } from "@/components/home/PriceFilter";
import { ProductGrid } from "@/components/home/ProductGrid";
import { ResultsBar } from "@/components/home/ResultsBar";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CATEGORIES } from "@/config/categories";
import { DEFAULT_SORT, type SortKey } from "@/config/sort";
import { MOCK_MESSAGES } from "@/lib/mock-messages";
import { MOCK_PRODUCTS } from "@/lib/mock-products";
import type { Product } from "@/types/product";

const EMPTY_PRICE: PriceRange = { min: "", max: "" };
/* مؤقت: بالـAPI الحجم بيحدده السيرفر */
const PAGE_SIZE = 4;

/* مؤقت: الفلترة والترتيب بتصير بالسيرفر لما نربط الـAPI */
function applyFilters(
  products: Product[],
  category: string,
  price: PriceRange,
  sort: SortKey,
  query: string,
): Product[] {
  const min = price.min === "" ? 0 : Number(price.min);
  const max = price.max === "" ? Infinity : Number(price.max);

  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category_id === category) &&
      p.price_ils >= min &&
      p.price_ils <= max &&
      p.name.includes(query),
  );

  switch (sort) {
    case "price_asc":
      return [...filtered].sort((a, b) => a.price_ils - b.price_ils);
    case "price_desc":
      return [...filtered].sort((a, b) => b.price_ils - a.price_ils);
    case "newest":
      return [...filtered].sort((a, b) => b.id - a.id);
    default:
      return filtered;
  }
}

export function HomePage() {
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState<PriceRange>(EMPTY_PRICE);
  const [sort, setSort] = useState<SortKey>(DEFAULT_SORT);
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [count, setCount] = useState(PAGE_SIZE);

  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();

  const filtered = applyFilters(products, category, price, sort, query);
  const shownProducts = filtered.slice(0, count);
  const hasFilters =
    category !== "all" || price.min !== "" || price.max !== "";

  /* أي تغيير بالفلترة أو الترتيب بيرجع العرض لأول صفحة */
  const resetPaging = () => setCount(PAGE_SIZE);

  const handleSendClick = () => console.log("send");

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    resetPaging();
  };

  const handlePriceChange = (value: PriceRange) => {
    setPrice(value);
    resetPaging();
  };

  const handleSortChange = (value: SortKey) => {
    setSort(value);
    resetPaging();
  };

  const handleClearFilters = () => {
    setCategory("all");
    setPrice(EMPTY_PRICE);
    resetPaging();
  };

  const handleToggleFavorite = (id: number) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, is_favorite: !p.is_favorite } : p,
      ),
    );

  return (
        <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col gap-8 px-4 pb-16 pt-6 lg:gap-10 lg:px-10 lg:pt-7">
      <MobileHeroCard className="md:hidden" onSendClick={handleSendClick} />
      <div className="max-md:hidden">
        <HeroBanner onSendClick={handleSendClick} />
      </div>

      <TrustStrip />

      <section
        aria-labelledby="browse-title"
                className="mt-6 flex flex-col gap-6 lg:mt-12"
      >
        <h2
          id="browse-title"
          className="font-display text-3xl leading-tight text-ribbon md:text-[38px]"
        >
          أهلاً، شو بدك تبعت اليوم؟
        </h2>

        <CategoryChips
          categories={CATEGORIES}
          value={category}
          onChange={handleCategoryChange}
        />

        <PriceFilter value={price} onChange={handlePriceChange} />

        <ResultsBar
          total={filtered.length}
          sort={sort}
          onSortChange={handleSortChange}
          hasFilters={hasFilters}
          onClearFilters={handleClearFilters}
        />

        <ProductGrid
          products={shownProducts}
          topSellerIds={[3, 7]}
          onToggleFavorite={handleToggleFavorite}
          onAdd={(id) => console.log("add", id)}
        />

        <LoadMore
          shown={shownProducts.length}
          total={filtered.length}
          onLoadMore={() => setCount((c) => c + PAGE_SIZE)}
        />
      </section>

      <DeliveredMessages messages={MOCK_MESSAGES} />
    </main>
  );
}