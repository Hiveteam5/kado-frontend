import { Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

function Notice({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-4">
      <div className="grid max-w-sm justify-items-center gap-4 rounded-3xl border border-line bg-white p-8 text-center">
        <h1 className="font-display text-2xl text-ribbon">{title}</h1>
        {children}
      </div>
    </main>
  );
}

/** بيحمي /admin/*: لازم دخول + role = admin. السيرفر بيرجع 403 لأي حدا غيرها */
export function AdminGuard() {
  const { session, me, isLoading, isBlocked, signInWithGoogle, signOut } =
    useAuth();

  if (isLoading || (session && !me && !isBlocked)) {
    return (
      <Notice title="لحظة…">
        <p className="text-soft">عم نتحقّق من حسابك.</p>
      </Notice>
    );
  }

  if (!session) {
    return (
      <Notice title="لوحة الإدارة">
        <p className="text-soft">سجّلي دخول بحساب الأدمن للمتابعة.</p>
        <button
          type="button"
          onClick={() => void signInWithGoogle(window.location.href)}
          className="h-12 rounded-full bg-ribbon px-8 font-bold text-white hover:bg-ribbon-deep"
        >
          المتابعة عبر Google
        </button>
      </Notice>
    );
  }

  if (isBlocked || me?.role !== "admin") {
    return (
      <Notice title="غير مسموح">
        <p className="text-soft">هاد الحساب ما عنده صلاحية دخول الإدارة.</p>
        <button
          type="button"
          onClick={() => void signOut()}
          className="h-11 rounded-full border-2 border-ribbon px-6 font-bold text-ribbon hover:bg-blush"
        >
          تسجيل الخروج
        </button>
      </Notice>
    );
  }

  return <Outlet />;
}