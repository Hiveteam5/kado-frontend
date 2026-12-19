import { useEffect, useState } from "react";

/** الوقت المتبقي بالميلي ثانية لحد `dueAt` (ISO بـ UTC). بيتحدّث كل ثانية ووقف عند الصفر */
export function useCountdown(dueAt: string | undefined): number | null {
  const target = dueAt ? Date.parse(dueAt) : Number.NaN;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (Number.isNaN(target)) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return Number.isNaN(target) ? null : Math.max(0, target - now);
}

/** 86399000 → "23:59:59" */
export function formatCountdown(ms: number): string {
  const total = Math.floor(ms / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return `${pad(hours)}:${pad(minutes)}:${pad(total % 60)}`;
}