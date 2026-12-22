import { FileText } from "lucide-react";
import { formatMoney } from "@/lib/format";
import { timeAgo } from "@/lib/time";
import { cn } from "@/lib/utils";
import type { AdminPayment } from "@/types/admin";

interface PaymentListItemProps {
  payment: AdminPayment;
  selected: boolean;
  onSelect: () => void;
}

export function PaymentListItem({
  payment,
  selected,
  onSelect,
}: PaymentListItemProps) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={selected}
        onClick={onSelect}
        className={cn(
          "flex w-full items-center gap-3 rounded-2xl border p-3 text-start transition-colors",
          selected
            ? "border-ribbon bg-blush/30"
            : "border-line/60 bg-white hover:bg-blush/20",
        )}
      >
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-blush/60 text-ribbon"
        >
          <FileText className="size-5" />
        </span>

        <span className="min-w-0 flex-1">
          <bdi className="block truncate font-sans font-bold text-ribbon">
            #{payment.tracking_code}
          </bdi>
          <span className="block truncate text-xs text-soft">
            {payment.customer_name ?? "—"} · {timeAgo(payment.sent_at)}
          </span>
        </span>

        <bdi className="shrink-0 text-sm font-bold text-ribbon">
          {formatMoney(payment.amount, payment.currency)}
        </bdi>
      </button>
    </li>
  );
}