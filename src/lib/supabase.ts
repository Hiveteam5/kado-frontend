import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

if (!url || !key) {
  throw new Error(
    "ناقص VITE_SUPABASE_URL أو VITE_SUPABASE_PUBLISHABLE_KEY بملف .env.local (وبإعدادات Vercel)",
  );
}

/* عميل وحيد للدخول فقط. كل البيانات بتيجي من الـ API تبعنا (lib/http.ts) */
export const supabase = createClient(url, key);