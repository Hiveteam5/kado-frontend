import { Camera, Heart, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Container } from "@/components/layout/Container";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductNotFound } from "@/components/product/ProductNotFound";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { useCart } from "@/hooks/useCart";
import { useCategories } from "@/hooks/useCategories";
import { useProduct } from "@/hooks/useProduct";
import { ApiError } from "@/lib/http";
import type { ProductDetail } from "@/types/product";

const TRUST_ITEMS = [
  { icon: Truck, text: "توصيل لحد باب البيت بغزة" },
  { icon: Camera, text: "صورة عند التسليم" },
  { icon: ShieldCheck, text: "دفع آمن من برّا" },
];

interface ProductViewProps {
  product: ProductDetail;
  categoryName?: string;
}

function ProductView({ product, categoryName }: ProductViewProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [cartFull, setCartFull] = useState(false);

  const total = Number((product.price_ils * quantity).toFixed(2));

  const handleAddToCart = () => {
    const added = addItem({
      productId: product.id,
      name: product.name,
      quantity,
      note,
    });
    setCartFull(!added);
  };

  /* مؤقت: المفضلة بدها تسجيل دخول */
  const handleFavorite = () =>
    console.log("favorite requires login", product.id);

  return (
    <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-start md:gap-8 lg:gap-12">
      <div className="md:col-start-2 md:row-start-1">
        <ProductGallery images={product.images} name={product.name} />
      </div>

      <div className="flex flex-col gap-5 md:col-start-1 md:row-span-2 md:row-start-1">
        <div className="flex flex-col items-start gap-2">
          {categoryName && (
            <span className="rounded-full bg-blush px-3 py-1 text-sm font-bold text-ribbon">
              {categoryName}
            </span>
          )}

          <h1 className="font-display text-3xl leading-tight text-ribbon md:text-4xl">
            {product.name}
          </h1>

          <p className="flex items-center gap-2 text-soft">
            من
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-full bg-blush text-sm font-bold text-ribbon"
            >
              {product.shop.name.charAt(0)}
            </span>
            <span className="font-bold text-cocoa">{product.shop.name}</span>
          </p>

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

        {/* ← جوال فقط: صف الكمية بالصفحة. على التابليت والديسكتوب الكمية صارت جوّا الشريط تحت */}
        <div className="flex items-center justify-between gap-4 md:hidden">
          <span className="font-bold text-cocoa">الكمية</span>
          <QuantityStepper value={quantity} onChange={setQuantity} />
        </div>

        {/* ← الشريط ملزّق بكل الأحجام: جوال فوق شريط التنقل، وتابليت وديسكتوب بأسفل النافذة */}
        <div className="sticky bottom-20 z-20 flex flex-col gap-2 md:bottom-4">
          {cartFull && (
            <p
              role="alert"
              className="rounded-2xl border border-line bg-mist px-4 py-2 text-sm font-medium text-ribbon"
            >
              السلة وصلت للحد الأقصى (50 هدية). كمّل طلبك أول وبعدين ضيف.
            </p>
          )}

          <div className="flex items-center gap-3 rounded-3xl border border-line bg-white p-3 shadow-lg">
            {/* ← تابليت وديسكتوب: الكمية جوّا الشريط */}
            <div className="max-md:hidden">
              <QuantityStepper value={quantity} onChange={setQuantity} />
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-soft">المجموع</span>
              <span className="font-sans text-xl font-bold text-ribbon">
                {total} ₪
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ribbon font-bold text-white transition-colors hover:bg-cocoa"
            >
              <ShoppingBag className="size-5" strokeWidth={2} aria-hidden="true" />
              أضف للسلة
            </button>

            <button
              type="button"
              aria-label="أضف للمفضلة"
              onClick={handleFavorite}
              className="flex size-12 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ribbon font-bold text-ribbon transition-colors hover:bg-blush md:w-auto md:px-5"
            >
              <Heart className="size-5" strokeWidth={2} aria-hidden="true" />
              <span className="max-md:hidden">أضف للمفضلة</span>
            </button>
          </div>
        </div>
      </div>

      <ul className="flex flex-col gap-3 rounded-3xl border border-line bg-white p-4 md:col-start-2 md:row-start-2">
        {TRUST_ITEMS.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 font-bold text-cocoa">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush text-ribbon">
              <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
            </span>
            {text}
          </li>
        ))}
      </ul>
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