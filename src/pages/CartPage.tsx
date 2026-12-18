import { ChevronRight, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { CartShopGroup } from "@/components/cart/CartShopGroup";
import { CouponField } from "@/components/cart/CouponField";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Container } from "@/components/layout/Container";
import { useCart } from "@/hooks/useCart";
import { useCartQuote } from "@/hooks/useCartQuote";
import { groupCartByShop } from "@/lib/cart";

const giftsLabel = (n: number) =>
  n === 1 ? "هدية وحدة" : n === 2 ? "هديتين" : n <= 10 ? `${n} هدايا` : `${n} هدية`;

const shopsLabel = (n: number) =>
  n === 1 ? "متجر واحد" : n === 2 ? "متجرين" : n <= 10 ? `${n} متاجر` : `${n} متجر`;

function EmptyCart() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-line bg-white p-8 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-blush text-ribbon">
        <ShoppingBag className="size-8" strokeWidth={2} aria-hidden="true" />
      </span>
      <h2 className="font-display text-2xl text-ribbon">سلتك فاضية</h2>
      <p className="text-soft">اختار هدية بتفرّح حدا بغزة.</p>
      <Link
        to="/"
        className="inline-flex h-12 items-center justify-center rounded-full bg-ribbon px-6 font-bold text-white"
      >
        تصفّح الهدايا
      </Link>
    </div>
  );
}

export function CartPage() {
  const navigate = useNavigate();
  const { lines, itemCount, setQuantity, removeLine } = useCart();
  const { data: quote, isError, error, isFetching, refetch } =
    useCartQuote(lines);

  const groups = groupCartByShop(lines, quote);
  const hasUnavailable = quote?.items.some((i) => !i.is_available) ?? false;
  const canCheckout =
    quote !== undefined && !isError && !hasUnavailable && lines.length > 0;

  // عدد المتاجر من الـ quote (المتاجر اللي منتجاتها متوفرة)
  const shopCount = new Set(
    quote?.items.flatMap((i) => (i.shop ? [i.shop.id] : [])),
  ).size;

  // صفحة المستلم بتحوّل للدخول لحالها لو الزبون مش داخل
  const handleCheckout = () => navigate("/checkout/recipient");

  return (
    <main className="flex min-w-0 flex-1 flex-col overflow-x-clip">
      <Container className="flex min-w-0 flex-1 flex-col gap-6 pb-16 pt-6 lg:pt-7">
        {lines.length === 0 ? (
          <>
            <h1 className="font-display text-3xl text-ribbon md:text-4xl">
              السلة
            </h1>
            <EmptyCart />
          </>
        ) : (
          <>
            <CheckoutSteps current={1} />

            <div className="grid min-w-0 gap-6 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-8">
              <div className="flex min-w-0 flex-col gap-4">
                <header className="flex flex-col gap-1">
                  <h1 className="font-display text-3xl text-ribbon md:text-4xl">
                    السلة
                  </h1>
                  <p className="text-soft">
                    {giftsLabel(itemCount)}
                    {shopCount > 0 && ` من ${shopsLabel(shopCount)}`}
                  </p>
                </header>

                {isError && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-mist p-4"
                  >
                    <p className="text-ribbon">
                      {error instanceof Error
                        ? error.message
                        : "ما قدرنا نحدّث الأسعار"}
                    </p>
                    <button
                      type="button"
                      onClick={() => refetch()}
                      className="h-10 rounded-full bg-ribbon px-5 font-bold text-white"
                    >
                      جرّب مرة ثانية
                    </button>
                  </div>
                )}

                {groups.map((group) => (
                  <CartShopGroup
                    key={group.key}
                    group={group}
                    onQuantityChange={setQuantity}
                    onRemove={removeLine}
                  />
                ))}

                <Link
                  to="/"
                  className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-full border-2 border-ribbon px-6 font-bold text-ribbon transition-colors hover:bg-ribbon hover:text-white"
                >
                  <ChevronRight
                    className="size-5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  كمّل التسوق
                </Link>
              </div>

              <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-28">
                <CouponField />
                <OrderSummary
                  quote={quote}
                  isUpdating={isFetching}
                  canCheckout={canCheckout}
                  onCheckout={handleCheckout}
                />
              </aside>
            </div>
          </>
        )}
      </Container>
    </main>
  );
}