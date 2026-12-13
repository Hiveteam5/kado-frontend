/** شكل المنتج كما بيرجع من السيرفر */
export interface ProductDto {
  id: number;
  name: string;
  image_url: string | null;
  price_ils: string;
  shop: { id: number; name: string };
  category_id: number;
  is_favorite?: boolean;
}

/** شكل المنتج اللي بتستعمله الواجهة (بعد التحويل) */
export interface Product {
  id: number;
  name: string;
  image_url: string | null;
  price_ils: number;
  shop: { id: number; name: string };
  category_id: number;
  is_favorite: boolean;
}

/** شكل الرد المقسّم لصفحات */
export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
}
export interface ProductDetailDto {
  id: number;
  name: string;
  description: string | null;
  price_ils: string;
  images: string[];
  shop: { id: number; name: string };
  category_id: number;
}

export interface ProductDetail extends Omit<ProductDetailDto, "price_ils"> {
  price_ils: number;
}