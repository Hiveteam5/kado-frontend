import basketImg from "@/assets/hero/hero-basket.jpg";
import cakeImg from "@/assets/cake.jpg";
import flowersImg from "@/assets/flowers.jpg";
import sweetsImg from "@/assets/sweets.jpg";
import type { Product } from "@/types/product";

/* بيانات تجريبية: بتنشال لما نربط الـAPI */
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "باقة ورد وردي",
    shop_id: 1,
    shop_name: "ورد غزة",
    category_id: "flowers",
    price_ils: 45,
    image_url: flowersImg,
    is_favorite: false,
  },
  {
    id: 2,
    name: "سلة هدايا مميزة",
    shop_id: 4,
    shop_name: "بيت الهدايا",
    category_id: "gifts",
    price_ils: 50,
    image_url: basketImg,
    is_favorite: true,
  },
  {
    id: 3,
    name: "بوكس حلويات مشكّلة",
    shop_id: 3,
    shop_name: "حلويات السلام",
    category_id: "sweets",
    price_ils: 55,
    image_url: sweetsImg,
    is_favorite: false,
  },
  {
    id: 4,
    name: "كيكة الفراولة",
    shop_id: 3,
    shop_name: "حلويات السلام",
    category_id: "sweets",
    price_ils: 60,
    image_url: cakeImg,
    is_favorite: true,
  },
  {
    id: 5,
    name: "باقة ورد أبيض ووردي",
    shop_id: 1,
    shop_name: "ورد غزة",
    category_id: "flowers",
    price_ils: 65,
    image_url: flowersImg,
    is_favorite: false,
  },
  {
    id: 6,
    name: "بوكس حلويات شرقية",
    shop_id: 3,
    shop_name: "حلويات السلام",
    category_id: "sweets",
    price_ils: 70,
    image_url: sweetsImg,
    is_favorite: false,
  },
  {
    id: 7,
    name: "كيكة عيد ميلاد",
    shop_id: 3,
    shop_name: "حلويات السلام",
    category_id: "sweets",
    price_ils: 80,
    image_url: cakeImg,
    is_favorite: false,
  },
  {
    id: 8,
    name: "سلة دبدوب وعطر",
    shop_id: 4,
    shop_name: "بيت الهدايا",
    category_id: "gifts",
    price_ils: 95,
    image_url: null,
    is_favorite: false,
  },
];