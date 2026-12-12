export interface Product {
  id: number;
  name: string;
  shop_id: number;
  shop_name: string;
  category_id: string;
  price_ils: number;
  image_url: string | null;
  is_favorite: boolean;
}