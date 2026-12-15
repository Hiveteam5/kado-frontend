import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { useMe } from "@/hooks/useMe";
import { ApiError } from "@/lib/http";
import { supabase } from "@/lib/supabase";
import { AuthContext, type AuthContextValue } from "./auth-context";

export function AuthProvider({ children }: { children: ReactNode }) {
  // الجلسة بالذاكرة فقط (من الحدث). supabase-js بيجدّد التوكن لحاله
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      setIsLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const token = session?.access_token;
  const meQuery = useMe(token);

  // توكن مرفوض من الـ API (401): الجلسة مش صالحة، بنطلّع الزبون
  const meError = meQuery.error;
  const isUnauthorized = meError instanceof ApiError && meError.status === 401;
  useEffect(() => {
    if (isUnauthorized) void supabase.auth.signOut();
  }, [isUnauthorized]);

  const signInWithGoogle = useCallback(
    async (redirectTo: string = window.location.href) => {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) throw error;
    },
    [],
  );

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      token,
      me: meQuery.data,
      isLoading,
      isBlocked:
        meError instanceof ApiError && meError.code === "ACCOUNT_BLOCKED",
      signInWithGoogle,
      signOut,
    }),
    [session, token, meQuery.data, isLoading, meError, signInWithGoogle, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}