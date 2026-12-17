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
    <article className="group kado-card-glow relative flex h-full flex-col overflow-hidden rounded-3xl border border-blush/80 bg-white transition-all duration-300 ease-out hover:-translate-y-2 hover:border-ribbon/45 hover:shadow-[0_18px_35px_-12px_rgba(95,11,11,0.22)]">
      <div className="relative aspect-square overflow-hidden bg-mist">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        ) : (
          <div
            role="img"
            aria-label={name}
            className="size-full bg-blush bg-[length:64px] bg-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            style={{ backgroundImage: "url(/pattern-tile.png)" }}
          />
        )}

        {/* تدرج خفيف يظهر عند التحويم لإعطاء عمق */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-ribbon/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <Link
          to={href}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-0"
        />

        {topSeller && (
          <span className="pointer-events-none absolute end-3 top-3 rounded-full bg-blush px-3 py-1 text-sm font-bold text-ribbon shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:bg-white">
            الأكثر طلباً
          </span>
        )}

        <button
          type="button"
          aria-label={is_favorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          aria-pressed={is_favorite}
          onClick={() => onToggleFavorite?.(id)}
          className="absolute start-3 top-3 z-10 flex size-10 items-center justify-center rounded-full border border-blush/70 bg-white/95 text-ribbon shadow-sm transition-all duration-200 hover:scale-110 hover:border-ribbon/40 hover:bg-mist active:scale-95"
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

      <div className="flex flex-1 flex-col gap-1 p-4 transition-colors duration-300 group-hover:bg-mist/25">
        <h3 className="text-[17px] font-bold leading-7 text-cocoa transition-all duration-200 group-hover:translate-x-[-2px] group-hover:text-ribbon">
          <Link to={href} className="hover:underline">
            {name}
          </Link>
        </h3>

        <p className="text-sm text-soft">
          {shop.name} · {SHOP_PLACE}
        </p>

        <div className="mt-auto flex flex-col gap-3 pt-3 md:flex-row md:items-center md:justify-between">
          <span className="font-sans text-lg font-bold leading-none text-ribbon transition-transform duration-200 group-hover:scale-105 md:text-xl">
            {price_ils} ₪
          </span>

          <button
            type="button"
            onClick={() => onAdd?.(id)}
            className="group/btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ribbon px-4 font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-cocoa hover:shadow-md active:translate-y-0 md:w-auto"
          >
            <ShoppingBag
              className="size-5 transition-transform duration-200 group-hover/btn:-rotate-6 group-hover/btn:scale-110"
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