import { ChevronLeft, Heart, ShoppingBag, Store } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Container } from "@/components/layout/Container";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductNotFound } from "@/components/product/ProductNotFound";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { useCart } from "@/hooks/useCart";
import { useCategories } from "@/hooks/useCategories";
import { useFavorites } from "@/hooks/useFavorites";
import { useProduct } from "@/hooks/useProduct";
import { ApiError } from "@/lib/http";
import { cn } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";

interface ProductViewProps {
  product: ProductDetail;
  categoryName?: string;
}

function ProductView({ product, categoryName }: ProductViewProps) {
  const { addItem } = useCart();
  const { favoriteIds, toggle } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [cartFull, setCartFull] = useState(false);

  const total = Number((product.price_ils * quantity).toFixed(2));
  const isFavorite = favoriteIds.has(product.id);

  const handleAddToCart = () => {
    const added = addItem({
      productId: product.id,
      name: product.name,
      quantity,
      note,
    });
    setCartFull(!added);
  };

  /* مش مسجّلة؟ الـ hook بيرسلها للدخول وبيضيف الهدية بعد ما ترجع */
  const handleFavorite = () =>
    toggle({
      id: product.id,
      name: product.name,
      image_url: product.images[0] ?? null,
      price_ils: product.price_ils,
      shop: product.shop,
      category_id: product.category_id,
    });

  return (
    <div className="flex flex-col gap-6">
      {/* مسار التنقل: الرئيسية > القسم > اسم الهدية (اسم القسم من GET /categories) */}
      <nav aria-label="مسار التنقل">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-soft">
          <li>
            <Link to="/" className="hover:text-ribbon">
              الرئيسية
            </Link>
          </li>
          {categoryName && (
            <>
              <li aria-hidden="true">
                <ChevronLeft className="size-4" />
              </li>
              <li>{categoryName}</li>
            </>
          )}
          <li aria-hidden="true">
            <ChevronLeft className="size-4" />
          </li>
          <li aria-current="page" className="font-medium text-cocoa">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* المعرض أول عنصر، فبيطلع على اليمين (الصفحة RTL)، والمعلومات على اليسار */}
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-start md:gap-8 lg:gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start gap-2">
            {/* سطر المتجر فوق العنوان: أيقونة + اسم المتجر · غزة (shop.name من الـ API، "غزة" نص ثابت) */}
            <p className="flex items-center gap-2 text-sm text-soft">
              <Store className="size-4 text-ribbon" aria-hidden="true" />
              <span className="font-bold text-ribbon">{product.shop.name}</span>
              <span aria-hidden="true">·</span>
              غزة
            </p>

            <h1 className="font-display text-3xl leading-tight text-ribbon md:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <p className="font-sans text-3xl font-bold text-ribbon">
              {product.price_ils} ₪
            </p>
          </div>

          {product.description && (
            <p className="leading-7 text-cocoa">{product.description}</p>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="gift-note" className="font-bold text-cocoa">
              كلمة مع الهدية{" "}
              <span className="font-normal text-soft">(اختياري)</span>
            </label>
            <textarea
              id="gift-note"
              rows={2}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="اكتب كلمتين من قلبك..."
              className="w-full resize-none rounded-2xl border border-line bg-white p-3 text-cocoa placeholder:text-soft/60 focus-visible:outline-2 focus-visible:outline-ribbon"
            />
            <p className="text-sm text-soft">
              الكلمة والكمية بتنحفظ بالسلة لحد ما تكمل الطلب.
            </p>
          </div>

          {/* جوال فقط: صف الكمية بالصفحة. على التابليت والديسكتوب الكمية جوّا الصف تحت */}
          <div className="flex items-center justify-between gap-4 md:hidden">
            <span className="font-bold text-cocoa">الكمية</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>

          {/* جوال: شريط ملزّق فوق شريط التنقل. تابليت وديسكتوب: صف عادي بالصفحة */}
          <div className="sticky bottom-20 z-20 flex flex-col gap-2 md:static">
            {cartFull && (
              <p
                role="alert"
                className="rounded-2xl border border-line bg-mist px-4 py-2 text-sm font-medium text-ribbon"
              >
                السلة وصلت للحد الأقصى (50 هدية). كمّل طلبك أول وبعدين ضيف.
              </p>
            )}

            <div className="flex items-center gap-3 rounded-3xl border border-line bg-white p-3 shadow-lg md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
              {/* تابليت وديسكتوب: الكمية جوّا الصف */}
              <div className="max-md:hidden">
                <QuantityStepper value={quantity} onChange={setQuantity} />
              </div>

              {/* السعر الكلي جوّا الزر: "أضف للسلة · 120 ₪" */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ribbon font-bold text-white transition-colors hover:bg-cocoa"
              >
                <ShoppingBag
                  className="size-5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                أضف للسلة · {total} ₪
              </button>

              {/* زر المفضلة دائرة بأيقونة بس بكل الأحجام */}
              <button
                type="button"
                aria-label={isFavorite ? "شيل من المفضلة" : "أضف للمفضلة"}
                aria-pressed={isFavorite}
                onClick={handleFavorite}
                className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-ribbon text-ribbon transition-colors hover:bg-blush"
              >
                <Heart
                  className={cn("size-5", isFavorite && "fill-ribbon")}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* صندوق الثقة الأفقي */}
      <TrustStrip />

      {/* منتجات من نفس القسم (GET /products?category=...)، بدون المنتج الحالي */}
      <RelatedProducts
        categoryId={product.category_id}
        excludeId={product.id}
      />
    </div>
  );
}

export function ProductPage() {
  const { id } = useParams();
  const productId = Number(id);
  const isValidId = Number.isInteger(productId) && productId > 0;

  const productQuery = useProduct(productId);
  const categoriesQuery = useCategories();

  function renderContent() {
    if (!isValidId) return <ProductNotFound />;

    if (productQuery.isPending) {
      return (
        <p className="rounded-3xl bg-white p-8 text-center text-soft">
          جاري تحميل الهدية... أول مرة ممكن ياخد لحظات.
        </p>
      );
    }

    if (productQuery.isError) {
      const error = productQuery.error;

      if (error instanceof ApiError && [400, 404].includes(error.status)) {
        return <ProductNotFound />;
      }

      return (
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center">
          <p className="text-cocoa">
            {error instanceof ApiError ? error.message : "تعذّر الاتصال بالسيرفر"}
          </p>
          <button
            type="button"
            onClick={() => productQuery.refetch()}
            className="h-12 rounded-full border-2 border-ribbon px-8 font-bold text-ribbon"
          >
            جرّب مرة ثانية
          </button>
        </div>
      );
    }

    const product = productQuery.data;
    const categoryName = categoriesQuery.data?.find(
      (category) => category.id === product.category_id,
    )?.name;

    return (
      <ProductView
        key={product.id}
        product={product}
        categoryName={categoryName}
      />
    );
  }

  return (
    <main className="flex flex-1 flex-col">
      <Container className="flex flex-1 flex-col gap-8 pb-16 pt-6 lg:pt-7">
        {renderContent()}
      </Container>
    </main>
  );
}