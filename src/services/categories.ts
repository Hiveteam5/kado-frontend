import { apiGet } from "@/lib/http";
import type { Category } from "@/types/category";

export async function fetchCategories(
  signal?: AbortSignal,
): Promise<Category[]> {
  const res = await apiGet<{ items: Category[] }>("/categories", {}, signal);
  return res.items;
}