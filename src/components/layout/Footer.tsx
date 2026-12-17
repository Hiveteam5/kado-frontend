import { Link } from "react-router-dom";

import logo from "@/assets/kado-logo-light.png";
import ribbonImage from "@/assets/hero-ribbon.webp";
import { NAV_ITEMS } from "@/config/navigation";

import { Container } from "./Container";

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

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-ribbon text-white">
      {/* الشريط يمين */}
      <img
        src={ribbonImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-28 -z-10 w-[420px] max-w-none -rotate-[32deg] opacity-40 mix-blend-screen md:w-[620px]"
      />
      {/* الشريط يسار (معكوس) */}
      <img
        src={ribbonImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -end-28 -z-10 w-[420px] max-w-none -scale-x-100 rotate-[32deg] opacity-40 mix-blend-screen md:w-[620px]"
      />

      <Container className="pb-24 pt-10 md:pb-7 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <img src={logo} alt="كادو" className="h-12 w-auto" />
            <p className="mt-4 max-w-[300px] text-base leading-[1.8] text-mist">
              هدايا بتوصل أهلك بغزة، وإنت من برّا.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-3.5 text-[17px] font-bold">{col.title}</h2>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="rounded text-[15px] text-blush outline-none transition-colors hover:text-white focus-visible:ring-[3px] focus-visible:ring-blush"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mb-5 mt-9 h-px bg-blush/30" />
        <p className="text-sm text-blush">© 2026 كادو. جميع الحقوق محفوظة.</p>
      </Container>
    </footer>
  );
}