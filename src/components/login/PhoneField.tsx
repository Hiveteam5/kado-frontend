import { ChevronDown, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatLocalPhone } from "@/lib/phone";

interface PhoneFieldProps {
  /** Local number, digits only (no country code, no leading 0). */
  value: string;
  onChange: (digits: string) => void;
  error?: string;
  countryCode?: string;
}

export function PhoneField({
  value,
  onChange,
  error,
  countryCode = "+970",
}: PhoneFieldProps) {
  return (
    <div>
      <Label htmlFor="phone" className="mb-2 lg:mb-2.5">
        رقم الموبايل
      </Label>

      <div className="flex gap-2 lg:gap-2.5">
        <Button
          type="button"
          variant="field"
          size="field"
          aria-label={`كود الدولة ${countryCode}`}
          className="w-[108px] shrink-0 lg:w-[132px]"
        >
          <Globe className="size-[18px]" strokeWidth={2} aria-hidden />
          <span dir="ltr">{countryCode}</span>
          <ChevronDown className="size-3.5 text-soft" strokeWidth={2.4} aria-hidden />
        </Button>

        <Input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          dir="ltr"
          placeholder="59 000 0000"
          value={formatLocalPhone(value)}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby="phone-help"
          className="text-left tracking-wide"
        />
      </div>

      <p
        id="phone-help"
        role={error ? "alert" : undefined}
        className={
          error
            ? "mt-2.5 px-0.5 text-[13px] leading-normal font-semibold text-red-800 lg:text-sm"
            : "mt-2.5 px-0.5 text-[13px] leading-normal text-soft lg:text-sm"
        }
      >
        {error ?? "بنستخدم رقمك بس لتأكيد الحساب ومتابعة طلباتك."}
      </p>
    </div>
  );
}
