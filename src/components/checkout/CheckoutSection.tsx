import type { ReactNode } from "react";

interface CheckoutSectionProps {
  title: string;
  /** عنصر بجنب العنوان (مثلاً زر "مستلم جديد") */
  action?: ReactNode;
  children: ReactNode;
}

export function CheckoutSection({
  title,
  action,
  children,
}: CheckoutSectionProps) {
  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-xl text-ribbon md:text-2xl">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}