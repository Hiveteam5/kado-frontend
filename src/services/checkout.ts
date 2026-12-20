import { apiGet, apiPatch, apiPost } from "@/lib/http";
import type {
  Area,
  AreaDto,
  NewRecipientInput,
  Recipient,
  RecipientDto,
  UpdateRecipientInput,
} from "@/types/checkout";

const toArea = (dto: AreaDto): Area => ({
  ...dto,
  delivery_fee_ils: Number(dto.delivery_fee_ils),
});

const toRecipient = (dto: RecipientDto): Recipient => ({
  ...dto,
  area: toArea(dto.area),
});

/** GET /areas (بدون دخول) */
export async function fetchAreas(signal?: AbortSignal): Promise<Area[]> {
  const dto = await apiGet<{ items: AreaDto[] }>("/areas", {}, signal);
  return dto.items.map(toArea);
}

/** GET /me/recipients (الأحدث أول) */
export async function fetchRecipients(
  token: string,
  signal?: AbortSignal,
): Promise<Recipient[]> {
  const dto = await apiGet<{ items: RecipientDto[] }>(
    "/me/recipients",
    {},
    signal,
    token,
  );
  return dto.items.map(toRecipient);
}

/** POST /me/recipients */
export async function createRecipient(
  input: NewRecipientInput,
  token: string,
): Promise<Recipient> {
  const dto = await apiPost<RecipientDto>(
    "/me/recipients",
    input,
    undefined,
    token,
  );
  return toRecipient(dto);
}

/** PATCH /me/recipients/:id (الطلبات القديمة بتحتفظ ببيانات المستلم وقت الطلب) */
export async function updateRecipient(
  id: number,
  changes: UpdateRecipientInput,
  token: string,
): Promise<Recipient> {
  const dto = await apiPatch<RecipientDto>(
    `/me/recipients/${id}`,
    changes,
    undefined,
    token,
  );
  return toRecipient(dto);
}