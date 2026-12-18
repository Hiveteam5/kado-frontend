import { Gift } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  const hasThumbs = images.length > 1;

  return (
    <div className="flex flex-col gap-3 md:flex-row-reverse md:items-start md:gap-3.5">
      {/* الصورة الكبيرة: مربعة دايماً */}
      <div className="aspect-square w-full min-w-0 overflow-hidden rounded-3xl bg-blush md:max-w-[27.5rem] md:flex-1">
        {current ? (
          <img
            src={current}
            alt={name}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 text-ribbon">
            <Gift className="size-16" strokeWidth={2} aria-hidden="true" />
            <p className="font-bold">ما في صورة لهالهدية</p>
          </div>
        )}
      </div>

      {/* المصغّرات: جنب الصورة على التابليت والديسكتوب، وتحتها على الجوال */}
      {hasThumbs && (
        <ul className="flex gap-2.5 overflow-x-auto pb-1 md:max-h-[28rem] md:flex-col md:overflow-x-visible md:overflow-y-auto md:pb-0">
          {images.map((src, index) => (
            <li key={`${src}-${index}`} className="shrink-0">
              <button
                type="button"
                aria-label={`الصورة ${index + 1}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "size-16 overflow-hidden rounded-2xl border-2 outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ribbon md:size-20",
                  index === active ? "border-ribbon" : "border-transparent",
                )}
              >
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}