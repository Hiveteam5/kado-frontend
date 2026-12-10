import { useState, type FormEvent } from "react";
import { ChevronRight, Heart } from "lucide-react";

import logo from "@/assets/kado-logo.png";
import { Button } from "@/components/ui/button";
import { isValidLocalPhone } from "@/lib/phone";

import { GoogleIcon, WhatsAppIcon } from "./icons";
import { PhoneField } from "./PhoneField";

interface LoginPageProps {
  /** Called with the full international number, e.g. "+970591234567". */
  onSendWhatsAppCode?: (phone: string) => void;
  onGoogleSignIn?: () => void;
  onBack?: () => void;
  termsHref?: string;
  privacyHref?: string;
}

export function LoginPage({
  onSendWhatsAppCode,
  onGoogleSignIn,
  onBack,
  termsHref = "/terms",
  privacyHref = "/privacy",
}: LoginPageProps) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string>();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidLocalPhone(phone)) {
      setError("اكتب رقم موبايل صحيح، بيبلش بـ 59 أو 56.");
      return;
    }
    setError(undefined);
    onSendWhatsAppCode?.(`+970${phone}`);
  }

  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center overflow-hidden bg-blush px-4 pt-[100px] pb-6 lg:justify-center lg:px-6 lg:py-8">
      {/* Desktop: ribbon cross + heart knot, as on the brand cover */}
      <div aria-hidden className="hidden lg:block">
        <div className="absolute inset-y-0 left-[72px] -z-10 w-[22px] bg-ribbon" />
        <div className="absolute inset-x-0 top-[74%] -z-10 h-[22px] bg-ribbon" />
        <div className="absolute top-[calc(74%-41px)] left-[33px] -z-10 flex size-[100px] items-center justify-center rounded-[28px] bg-ribbon">
          <Heart className="size-12 fill-white text-white" />
        </div>
      </div>

      <Button
        type="button"
        variant="light"
        size="icon"
        aria-label="رجوع"
        onClick={onBack}
        className="absolute start-5 top-6 lg:start-10 lg:top-9"
      >
        <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
      </Button>

      {/* .login-fit scales the content down on short desktop windows (see index.css) */}
      <div className="login-fit flex w-full flex-col items-center">
        <img
          src={logo}
          alt="كادو"
          className="mb-9 h-auto w-60 lg:mb-10"
          width={240}
        />

        <div className="relative isolate w-full max-w-md lg:max-w-[580px]">
          {/* Mobile: ribbon wrapped around the card (full-bleed band behind it) */}
          <div
            aria-hidden
            className="absolute top-1/2 -inset-x-[100vw] h-3.5 -translate-y-1/2 bg-ribbon lg:hidden"
          />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative flex flex-col gap-[26px] rounded-[32px] bg-white px-5 pt-9 pb-[26px] lg:gap-9 lg:rounded-[40px] lg:px-16 lg:pt-14 lg:pb-11"
          >
            <header className="text-center">
              <h1 className="font-display text-4xl leading-tight font-normal lg:text-[54px]">
                أهلاً فيك بكادو
              </h1>
              <p className="mt-0.5 text-base leading-relaxed text-soft lg:mt-2 lg:text-lg">
                ادخل رقم موبايلك ومنبعتلك كود على واتساب
              </p>
            </header>

            <PhoneField value={phone} onChange={setPhone} error={error} />

            <div className="flex flex-col gap-4 lg:gap-[18px]">
              <Button type="submit">
                <WhatsAppIcon className="size-6 lg:size-[26px]" />
                ابعتلي الكود على واتساب
              </Button>

              <div className="flex items-center gap-3.5" role="separator">
                <span className="h-px flex-1 bg-blush" />
                <span className="text-sm text-soft">أو</span>
                <span className="h-px flex-1 bg-blush" />
              </div>

              <Button type="button" variant="outline" onClick={onGoogleSignIn}>
                <GoogleIcon className="size-[22px] lg:size-6" />
                الدخول بحساب Google
              </Button>
            </div>

            <p className="text-center text-[13px] leading-[1.7] text-soft lg:text-sm">
              لما تكمّل، إنت موافق على{" "}
              <a href={termsHref} className={linkClass}>
                الشروط
              </a>{" "}
              و{" "}
              <a href={privacyHref} className={linkClass}>
                سياسة الخصوصية
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

const linkClass =
  "rounded-sm font-bold text-ribbon no-underline outline-none hover:text-soft focus-visible:ring-[3px] focus-visible:ring-ribbon";