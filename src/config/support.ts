/** رقم واتساب الدعم بصيغة دولية بدون + (مثلاً "970599123456"). فاضي = الأزرار مخفية */
export const SUPPORT_WHATSAPP = "";

/** رابط محادثة واتساب جاهز برسالة، أو null لو الرقم مش معروف */
export const supportLink = (message: string): string | null =>
  SUPPORT_WHATSAPP
    ? `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(message)}`
    : null;