// ===== المناطق والمستلمين (كما من الـ API) =====
// ===== المناطق والمستلمين (كما من الـ API) =====
export interface AreaDto {
  id: number;
  name: string;
  city: string;
  delivery_fee_ils: string; // نص "10.00"
}

export interface RecipientDto {
  id: number;
  name: string;
  phone: string; // +970599123456
  area: AreaDto;
  address: string;
  landmark: string | null;
  relation: string | null;
}

// ===== بعد تحويل الرسوم لأرقام =====
export interface Area extends Omit<AreaDto, "delivery_fee_ils"> {
  delivery_fee_ils: number;
}

export interface Recipient extends Omit<RecipientDto, "area"> {
  area: Area;
}

// جسم POST /me/recipients
export interface NewRecipientInput {
  name: string;
  phone: string;
  area_id: number;
  address: string;
  landmark?: string;
  relation?: string;
}

// جسم PATCH /me/recipients/:id: بس الحقول اللي تغيّرت (واحد على الأقل).
// landmark و relation بتنمسح بـ null، والباقي ما بينمسح.
export interface UpdateRecipientInput {
  name?: string;
  phone?: string;
  area_id?: number;
  address?: string;
  landmark?: string | null;
  relation?: string | null;
}

// ===== اختيارات الزبون بشاشة المستلم والتوصيل =====
export type DeliverySlot = "morning" | "noon" | "evening";

export interface DeliveryChoice {
  /** null = أقرب وقت، أو يوم من بكرا لـ 30 يوم بصيغة "2026-12-20" (بتوقيت غزة) */
  date: string | null;
  /** null = أي وقت */
  slot: DeliverySlot | null;
}

export interface GiftOptions {
  message: string; // لحد 300 حرف
  isAnonymous: boolean;
  isSurprise: boolean;
}