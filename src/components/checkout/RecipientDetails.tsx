import { Pencil } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { Recipient } from "@/types/checkout";
import { CheckoutSection } from "./CheckoutSection";

function Item({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-sm text-soft">{label}</dt>
      <dd className="font-medium text-cocoa">{children}</dd>
    </div>
  );
}

interface RecipientDetailsProps {
  recipient: Recipient;
  /** بيفتح تعديل المستلم المحفوظ */
  onEdit: () => void;
}

export function RecipientDetails({ recipient, onEdit }: RecipientDetailsProps) {
  return (
    <CheckoutSection
      title="العنوان"
      action={
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-bold text-ribbon transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon"
        >
          <Pencil className="size-4" strokeWidth={2.5} aria-hidden="true" />
          تعديل
        </button>
      }
    >
      <dl className="grid gap-4 md:grid-cols-2">
        <Item label="رقم جوال المستلم">
          <span dir="ltr">{recipient.phone}</span>
        </Item>
        <Item label="المنطقة">
          {recipient.area.city} · {recipient.area.name}
        </Item>
        <Item label="رسوم التوصيل">
          <span className="font-bold text-ribbon">
            {formatPrice(recipient.area.delivery_fee_ils)}
          </span>
        </Item>
        <Item label="الشارع والبناية">{recipient.address}</Item>
        {recipient.landmark && (
          <Item label="علامة مميزة">{recipient.landmark}</Item>
        )}
      </dl>
    </CheckoutSection>
  );
}