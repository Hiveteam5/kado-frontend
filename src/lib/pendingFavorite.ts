const KEY = "kado-pending-favorite";

/** غير مسجّلة وضغطت القلب: بنحفظ المنتج لحد ما ترجع من تسجيل الدخول */
export function savePendingFavorite(productId: number) {
  try {
    sessionStorage.setItem(KEY, String(productId));
  } catch {
    /* التخزين مقفل: بنكمل بدونه */
  }
}

/** بنقرأ وبنمسح بنفس اللحظة، حتى ما يتضاف مرتين */
export function takePendingFavorite(): number | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw === null) return null;
    sessionStorage.removeItem(KEY);
    const id = Number(raw);
    return Number.isInteger(id) && id > 0 ? id : null;
  } catch {
    return null;
  }
}