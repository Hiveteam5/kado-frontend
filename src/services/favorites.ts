import { apiDelete, apiGet, apiPost } from "@/lib/http";
import { toProduct } from "@/services/products";
import type { Product, ProductDto } from "@/types/product";

/** المفضلة بترجع بشكل المنتج + تاريخ الإضافة (بدون صفحات) */
interface FavoriteDto extends ProductDto {
  added_at: string;
}

export async function fetchFavorites(
  token: string,
  signal?: AbortSignal,
): Promise<Product[]> {
  const res = await apiGet<{ items: FavoriteDto[] }>(
    "/me/favorites",
    {},
    signal,
    token,
  );
  return res.items.map((dto) => ({ ...toProduct(dto), is_favorite: true }));
}

/** 201 تمت الإضافة أو 200 موجود من قبل: الاثنين نجاح */
export function addFavorite(productId: number, token: string) {
  return apiPost<unknown>(
    "/me/favorites",
    { product_id: productId },
    undefined,
    token,
  );
}

/** 204 دايماً، حتى لو ما كان بالمفضلة */
export function removeFavorite(productId: number, token: string) {
  return apiDelete(`/me/favorites/${productId}`, undefined, token);
}