import type { ReactNode } from "react";

export function AdminCard({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-4 rounded-3xl border border-line bg-white p-5">
      {title && <h2 className="font-display text-xl text-ribbon">{title}</h2>}
      {children}
    </section>
  );
}

export function AdminField({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div>
      <dt className="text-sm text-soft">{label}</dt>
      <dd className="font-medium text-cocoa wrap-anywhere">
        {value === null || value === undefined || value === "" ? "—" : value}
      </dd>
    </div>
  );
}