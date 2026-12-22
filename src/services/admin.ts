import { apiGet, apiPatch, apiPatchForm } from "@/lib/http";
import { rangeBounds } from "@/lib/adminOrders";
import type {
  AdminCheckoutDetails,
  AdminCheckoutFilters,
  AdminCheckoutsPage,
  AdminPaymentsPage,
  PaymentReview,
  StatusUpdateInput,
} from "@/types/admin";

/* ───────── المدفوعات ───────── */

/** GET /admin/payments: الأقدم أول. المراجَعة بتختفي من القائمة */
export function fetchAdminPayments(
  token: string,
  signal?: AbortSignal,
): Promise<AdminPaymentsPage> {
  return apiGet<AdminPaymentsPage>(
    "/admin/payments",
    { page: 1, limit: 20 },
    signal,
    token,
  );
}

/** PATCH /admin/payments/:id → 204 */
export function reviewPayment(
  id: number,
  review: PaymentReview,
  token: string,
): Promise<void> {
  return apiPatch<void>(`/admin/payments/${id}`, review, undefined, token);
}

/* ───────── الطلبات ───────── */

const CHECKOUTS_LIMIT = 20;

/** GET /admin/checkouts: الأحدث أول، مع فلاتر */
export function fetchAdminCheckouts(
  filters: AdminCheckoutFilters,
  page: number,
  token: string,
  signal?: AbortSignal,
): Promise<AdminCheckoutsPage> {
   const range = rangeBounds(filters.range);

  return apiGet<AdminCheckoutsPage>(
    "/admin/checkouts",
    {
      page,
      limit: CHECKOUTS_LIMIT,
      status: filters.status,
      from: range?.from,
      to: range?.to,
      search: filters.search.trim().slice(0, 20),
    },
    signal,
    token,
  );
}

/** GET /admin/checkouts/:tracking_code */
export function fetchAdminCheckout(
  code: string,
  token: string,
  signal?: AbortSignal,
): Promise<AdminCheckoutDetails> {
  return apiGet<AdminCheckoutDetails>(
    `/admin/checkouts/${encodeURIComponent(code)}`,
    {},
    signal,
    token,
  );
}

/** PATCH /admin/checkouts/:code/status (multipart) → 204 */
export function updateCheckoutStatus(
  code: string,
  input: StatusUpdateInput,
  token: string,
): Promise<void> {
  const form = new FormData();
  form.append("status", input.status);
  if (input.photo) form.append("photo", input.photo);
  const note = input.note?.trim();
  if (note) form.append("note", note);

  return apiPatchForm<void>(
    `/admin/checkouts/${encodeURIComponent(code)}/status`,
    form,
    undefined,
    token,
  );
}