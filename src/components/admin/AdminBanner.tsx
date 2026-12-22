import heroImage from "@/assets/hero-gifts.jpg";

interface AdminBannerProps {
  title: string;
  description?: string;
}

/** البانر العلوي: صورة الهدايا على اليسار وبتختفي تدريجياً باتجاه العنوان */
export function AdminBanner({ title, description }: AdminBannerProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-cream-deep/70 bg-header px-6 py-6 shadow-[0_8px_30px_rgba(95,11,11,0.06)] md:px-8 md:py-7">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute left-0 top-0 -z-20 h-full w-3/5 object-cover object-left md:w-1/2"
      />
      {/* تدرّج من الشفاف (عند الصورة) إلى لون البانر (عند العنوان) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,transparent_0%,var(--color-header)_42%)]"
      />

      <h1 className="font-display text-3xl text-ribbon md:text-4xl">{title}</h1>
      {description && <p className="mt-1 text-soft">{description}</p>}
    </section>
  );
}