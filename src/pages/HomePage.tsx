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
import { Container } from "@/components/layout/Container";
import {
  ALL_CATEGORY_ID,
  ALL_OPTION,
  toCategoryOption,
} from "@/config/categories";
import { DEFAULT_SORT, type SortKey } from "@/config/sort";
import { useCart } from "@/hooks/useCart";
import { useCategories } from "@/hooks/useCategories";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useProducts, type ProductsFilters } from "@/hooks/useProducts";
import { ApiError } from "@/lib/http";
import { MOCK_MESSAGES } from "@/lib/mock-messages";
import { cn } from "@/lib/utils";

const EMPTY_PRICE: PriceRange = { min: "", max: "" };

const toNumber = (value: string) => (value === "" ? undefined : Number(value));

export function HomePage() {
  const [category, setCategory] = useState(ALL_CATEGORY_ID);
  const [price, setPrice] = useState<PriceRange>(EMPTY_PRICE);
  const [sort, setSort] = useState<SortKey>(DEFAULT_SORT);

  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();

  /* بنأخر الطلب شوي لحد ما تخلص الكتابة */
  const debouncedPrice = useDebouncedValue(price);
  const debouncedQuery = useDebouncedValue(query);

  const filters: ProductsFilters = {
    category: category === ALL_CATEGORY_ID ? undefined : Number(category),
    q: debouncedQuery || undefined,
    minPrice: toNumber(debouncedPrice.min),
    maxPrice: toNumber(debouncedPrice.max),
    sort,
  };

  const categoriesQuery = useCategories();
  const categoryOptions = [
    ALL_OPTION,
    ...(categoriesQuery.data ?? []).map(toCategoryOption),
  ];

  const productsQuery = useProducts(filters);
  const products = productsQuery.data?.products ?? [];
  const total = productsQuery.data?.total ?? 0;

  const { addItem } = useCart();

  const hasFilters =
    category !== ALL_CATEGORY_ID || price.min !== "" || price.max !== "";

  const handleSendClick = () => console.log("send");

  const handleClearFilters = () => {
    setCategory(ALL_CATEGORY_ID);
    setPrice(EMPTY_PRICE);
  };

  /* من الكرت: كمية 1 وبدون كلمة، والتعديل بيصير من السلة */
  const handleAdd = (id: number) => {
    const product = products.find((p) => p.id === id);
    if (product) {
      addItem({ productId: id, name: product.name, quantity: 1, note: "" });
    }
  };

  /* مؤقت: المفضلة بدها تسجيل دخول */
  const handleToggleFavorite = (id: number) =>
    console.log("favorite requires login", id);

  const errorMessage =
    productsQuery.error instanceof ApiError
      ? productsQuery.error.message
      : "تعذّر الاتصال بالسيرفر";

  return (
    <main className="flex flex-1 flex-col">
      <Container className="flex flex-1 flex-col gap-8 pb-16 pt-6 lg:gap-10 lg:pt-7">
        <MobileHeroCard className="lg:hidden" onSendClick={handleSendClick} />
        <div className="max-lg:hidden">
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
            categories={categoryOptions}
            value={category}
            onChange={setCategory}
          />

          <PriceFilter value={price} onChange={setPrice} />

          <ResultsBar
            total={total}
            sort={sort}
            onSortChange={setSort}
            hasFilters={hasFilters}
            onClearFilters={handleClearFilters}
          />

          {productsQuery.isPending ? (
            <p className="rounded-3xl bg-white p-8 text-center text-soft">
              جاري تحميل الهدايا... أول مرة ممكن ياخد لحظات.
            </p>
          ) : productsQuery.isError ? (
            <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center">
              <p className="text-cocoa">{errorMessage}</p>
              <button
                type="button"
                onClick={() => productsQuery.refetch()}
                className="h-12 rounded-full border-2 border-ribbon px-8 font-bold text-ribbon"
              >
                جرّب مرة ثانية
              </button>
            </div>
          ) : (
            <div
              className={cn(
                "flex flex-col gap-6 transition-opacity",
                productsQuery.isPlaceholderData && "opacity-60",
              )}
            >
              <ProductGrid
                products={products}
                topSellerIds={[1, 6]}
                onToggleFavorite={handleToggleFavorite}
                onAdd={handleAdd}
              />

              <LoadMore
                shown={products.length}
                total={total}
                onLoadMore={() => productsQuery.fetchNextPage()}
              />
            </div>
          )}
        </section>

        <DeliveredMessages messages={MOCK_MESSAGES} />
      </Container>
    </main>
  );
}