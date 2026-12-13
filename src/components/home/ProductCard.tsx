import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

/* شكل فقط بالمرحلة الأولى: التقييمات مش جاية من السيرفر */
const SHOW_RATING = true;
const PLACEHOLDER_RATING = "4.8";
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
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <div className="relative aspect-square bg-mist">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={name}
            className="size-full bg-blush bg-[length:64px] bg-center"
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
          <span className="absolute start-3 top-3 rounded-full bg-blush px-3 py-1 text-sm font-bold text-ribbon">
            الأكثر طلباً
          </span>
        )}

        <button
          type="button"
          aria-label={is_favorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}
          aria-pressed={is_favorite}
          onClick={() => onToggleFavorite?.(id)}
          className="absolute end-3 top-3 flex size-10 items-center justify-center rounded-full bg-white text-ribbon"
        >
          <Heart
            className={cn("size-5", is_favorite && "fill-ribbon")}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-[17px] font-bold leading-7 text-cocoa">
          <Link to={href} className="hover:underline">
            {name}
          </Link>
        </h3>

        <p className="text-sm text-soft">
          {shop.name} · {SHOP_PLACE}
        </p>

        {SHOW_RATING && (
          <p
            className="flex items-center gap-1 text-sm text-soft"
            aria-hidden="true"
          >
            <Star className="size-4 fill-ribbon text-ribbon" strokeWidth={2} />
            {PLACEHOLDER_RATING}
          </p>
        )}

        <div className="mt-auto flex flex-col gap-3 pt-3 md:flex-row md:items-center md:justify-between">
          <span className="font-sans text-2xl font-bold leading-none text-ribbon">
            {price_ils} ₪
          </span>

          <button
            type="button"
            onClick={() => onAdd?.(id)}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ribbon px-4 font-bold text-white md:w-auto"
          >
            <ShoppingBag className="size-5" strokeWidth={2} aria-hidden="true" />
            أضف
          </button>
        </div>
      </div>
    </article>
  );
}