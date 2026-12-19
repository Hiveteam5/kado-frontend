import type { SortKey } from "@/config/sort";
import { apiGet } from "@/lib/http";
import type {
  Paginated,
  Product,
  ProductDetail,
  ProductDetailDto,
  ProductDto,
} from "@/types/product";

export interface ProductsQuery {
  category?: number;
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortKey;
  page?: number;
  limit?: number;
}

/* السيرفر بيرجع السعر نص ("50.00") والمفضلة ممكن تغيب */
export function toProduct(dto: ProductDto): Product {
  return {
    ...dto,
    price_ils: Number(dto.price_ils),
    is_favorite: dto.is_favorite ?? false,
  };
}

export async function fetchProducts(
  query: ProductsQuery = {},
  signal?: AbortSignal,
): Promise<Paginated<Product>> {
  const res = await apiGet<Paginated<ProductDto>>(
    "/products",
    {
      category: query.category,
      q: query.q,
      min_price: query.minPrice,
      max_price: query.maxPrice,
      sort: query.sort,
      page: query.page,
      limit: query.limit,
    },
    signal,
  );

  return { ...res, items: res.items.map(toProduct) };
}

export async function fetchProduct(
  id: number,
  signal?: AbortSignal,
): Promise<ProductDetail> {
  const dto = await apiGet<ProductDetailDto>(`/products/${id}`, {}, signal);
  return { ...dto, price_ils: Number(dto.price_ils) };
}