import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

/* بالبداية بندعم غزة بس */
const SHOP_PLACE = "غزة";

interface ProductCardProps {
  product: Product;
  topSeller?: boolean;
  onToggleFavorite?: (id: number) => void;
  onAdd?: (id: number) => void;
}

export function ProductCard({
  product,
  topSeller = false,
  onToggleFavorite,
  onAdd,
}: ProductCardProps) {
  const { id, name, shop, price_ils, image_url, is_favorite } = product;
  const href = `/products/${id}`;

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border-2 border-transparent bg-transparent p-1.5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ribbon/50">
      {/* منطقة الصورة الدائرية */}
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-mist transition-shadow duration-300 group-hover:shadow-[0_14px_28px_-12px_rgba(95,11,11,0.2)]">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div
            role="img"
            aria-label={name}
            className="size-full bg-blush bg-[length:64px] bg-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            style={{ backgroundImage: "url(/pattern-tile.png)" }}
          />
        )}

        <Link
          to={href}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0"
        />

        {topSeller && (
          <span className="pointer-events-none absolute end-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ribbon shadow-sm">
            الأكثر طلباً
          </span>
        )}

        <button
          type="button"
          aria-label={is_favorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          aria-pressed={is_favorite}
          onClick={() => onToggleFavorite?.(id)}
          className="absolute start-3 top-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/95 text-ribbon shadow-sm transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <Heart
            className={cn(
              "size-5 transition-transform duration-200",
              is_favorite && "fill-ribbon scale-110",
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* الكلام مباشرة على خلفية الصفحة بدون خلفية بيضاء للكرت */}
      <div className="flex flex-1 flex-col gap-1 px-1.5 pt-3 pb-1">
        <h3 className="text-[17px] font-bold leading-7 text-cocoa transition-colors duration-200 group-hover:text-ribbon">
          <Link to={href} className="hover:underline">
            {name}
          </Link>
        </h3>

        <p className="text-sm text-soft">
          {shop.name} · {SHOP_PLACE}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-sans text-lg font-bold leading-none text-ribbon md:text-xl">
            {price_ils} ₪
          </span>

          <button
            type="button"
            onClick={() => onAdd?.(id)}
            className="group/btn inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ribbon/15 bg-[#FCE8EC] px-4 text-sm font-bold text-ribbon shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5D0D8] active:translate-y-0"
          >
            <ShoppingBag
              className="size-4 transition-transform duration-200 group-hover/btn:scale-110"
              strokeWidth={2}
              aria-hidden="true"
            />
            أضف
          </button>
        </div>
      </div>
    </article>
  );
}