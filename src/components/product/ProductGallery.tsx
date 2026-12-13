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

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square overflow-hidden rounded-3xl bg-blush">
        {current ? (
          <img src={current} alt={name} className="size-full object-cover" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-4 text-ribbon">
            <Gift className="size-20" strokeWidth={2} aria-hidden="true" />
            <p className="font-bold">ما في صورة لهالهدية</p>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <ul className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                aria-label={`الصورة ${index + 1}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "size-16 overflow-hidden rounded-2xl border-2 transition-colors md:size-20",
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