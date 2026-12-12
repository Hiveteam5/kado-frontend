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