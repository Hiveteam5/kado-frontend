import { useState } from "react";
import { AdminCard } from "@/components/admin/AdminCard";
import { PaymentDetail } from "@/components/admin/PaymentDetail";
import { PaymentListItem } from "@/components/admin/PaymentListItem";
import { useAdminPayments, useReviewPayment } from "@/hooks/useAdminPayments";

export function AdminPaymentsPage() {
  const query = useAdminPayments();
  const review = useReviewPayment();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const items = query.data?.items ?? [];
  const total = query.data?.total ?? 0;
  /* لو الدفعة المختارة راحت (انراجعت) بنفتح أول وحدة بالقائمة */
  const selected = items.find((p) => p.id === selectedId) ?? items[0];

  if (query.isPending) {
    return <p className="py-12 text-center text-soft">عم نحمّل الدفعات…</p>;
  }

  if (query.isError) {
    return (
      <p role="alert" className="py-12 text-center text-red-700">
        {query.error instanceof Error
          ? query.error.message
          : "ما قدرنا نجيب الدفعات"}
      </p>
    );
  }

  return (
    <div className="grid gap-5">
      {review.isError && (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800"
        >
          {review.error instanceof Error
            ? review.error.message
            : "ما قدرنا ننفّذ العملية"}
        </p>
      )}

      {items.length === 0 || !selected ? (
        <div className="rounded-3xl border border-line bg-white p-10 text-center text-soft">
          ما في دفعات بانتظار المراجعة.
        </div>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[20rem_1fr]">
          <AdminCard title={`بانتظار المراجعة (${total})`}>
            <ul className="grid gap-2">
              {items.map((payment) => (
                <PaymentListItem
                  key={payment.id}
                  payment={payment}
                  selected={payment.id === selected.id}
                  onSelect={() => setSelectedId(payment.id)}
                />
              ))}
            </ul>

            {total > items.length && (
              <p className="text-center text-xs text-soft">
                بعد ما تراجعي هدول، بتظهر باقي الدفعات ({total - items.length}).
              </p>
            )}

            <button
              type="button"
              onClick={() => void query.refetch()}
              disabled={query.isFetching}
              className="h-10 rounded-full border border-line bg-white text-sm font-bold text-ribbon hover:bg-blush disabled:opacity-60"
            >
              {query.isFetching ? "عم نحدّث…" : "تحديث"}
            </button>
          </AdminCard>

          <PaymentDetail
            key={selected.id}
            payment={selected}
            isPending={
              review.isPending && review.variables?.id === selected.id
            }
            onReview={(id, body) => review.mutate({ id, review: body })}
          />
        </div>
      )}
    </div>
  );
}