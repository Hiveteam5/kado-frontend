import { createContext } from "react";
import type { Session } from "@supabase/supabase-js";
import type { Me } from "@/types/auth";

export interface AuthContextValue {
  session: Session | null;
  /** التوكن اللي بنبعته للـ API بالهيدر Authorization */
  token: string | undefined;
  /** حساب كادو (من GET /me) */
  me: Me | undefined;
  /** لسا عم نقرأ الجلسة من المتصفح (أول تحميل) */
  isLoading: boolean;
  /** الحساب محظور (403 ACCOUNT_BLOCKED) */
  isBlocked: boolean;
  /** بيودّي الزبون لجوجل ويرجّعه على redirectTo (الافتراضي: الصفحة الحالية) */
  signInWithGoogle: (redirectTo?: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);