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

export function RecipientDetails({ recipient }: { recipient: Recipient }) {
  return (
    <CheckoutSection title="العنوان">
      <dl className="grid gap-4 md:grid-cols-2">
        <Item label="رقم جوال المستلم">
          <span dir="ltr">{recipient.phone}</span>
        </Item>
        <Item label="المنطقة">
          {recipient.area.city} · {recipient.area.name}
        </Item>
        <Item label="الشارع والبناية">{recipient.address}</Item>
        {recipient.landmark && (
          <Item label="علامة مميزة">{recipient.landmark}</Item>
        )}
      </dl>
    </CheckoutSection>
  );
}