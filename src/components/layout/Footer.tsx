import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_ITEMS } from "@/config/navigation";

import logo from "@/assets/logo.png"; // اللوغو الغامق
import { Container } from "./Container";

const SOCIALS = [
  { label: "Kado", href: "https://www.instagram.com/kado_giveto/" },
  { label: "HIVE", href: "https://www.instagram.com/hiveteam05/" },
];

const columns = [
  {
    title: "الصفحات",
    links: [
      ...NAV_ITEMS.map(({ to, label }) => ({ to, label })),
      { label: "حسابي", to: "/account" },
    ],
  },
  {
    title: "مساعدة",
    links: [
      { label: "كيف بتشتغل كادو؟", to: "/how-it-works" },
      { label: "أسئلة شائعة", to: "/faq" },
      { label: "تواصل عبر واتساب", to: "/contact" },
    ],
  },
  {
    title: "قانوني",
    links: [
      { label: "الشروط", to: "/terms" },
      { label: "سياسة الخصوصية", to: "/privacy" },
    ],
  },
];

/* أيقونات الشركات مش مضمونة بـ lucide-react، فالـ SVG هون */
function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
            className="size-[18px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const FOCUS =
  "outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon/60";

export function Footer() {
  return (
    <footer className="bg-[#F8EEEC] text-ribbon">
      {/* الشريط العنابي */}
      <div
        aria-hidden="true"
        className="h-5 w-full bg-[linear-gradient(to_bottom,#64000A_0%,#7A0A15_28%,#D998A3_42%,#F2C4CC_50%,#D998A3_58%,#7A0A15_72%,#64000A_100%)] shadow-[0_2px_6px_rgba(0,0,0,0.08)]"
      />

      <Container className="pb-24 pt-12 md:pb-8 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <img src={logo} alt="كادو" className="h-12 w-auto" />
            <p className="mt-4 max-w-[300px] text-base leading-[1.8] text-ribbon/80">
              هدايا بتوصل أهلك بغزة، وإنت من برّا.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <ShieldCheck className="size-4" aria-hidden="true" />
              دفع آمن · مراجعة كل تحويل
            </p>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {SOCIALS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    dir="ltr"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} on Instagram`}
                                      className={`inline-flex h-10 min-w-28 items-center justify-center gap-2 rounded-full border border-ribbon/20 bg-white/50 px-4 text-[15px] font-bold text-ribbon transition-colors hover:bg-blush ${FOCUS}`}
                  >
                    <InstagramIcon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 text-[17px] font-bold">{col.title}</h2>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={`rounded text-[15px] text-ribbon/75 transition-colors hover:text-ribbon hover:underline ${FOCUS}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 h-px bg-ribbon/15" />

        
      </Container>
    </footer>
  );
}