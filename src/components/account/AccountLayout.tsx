import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AccountSidebar } from "@/components/account/AccountSidebar";
import { Container } from "@/components/layout/Container";
import { useAuth } from "@/hooks/useAuth";

export function AccountLayout() {
  const { token, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;
  if (!token) {
    const next = encodeURIComponent(location.pathname);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  return (
    <main className="flex-1 py-8 text-cocoa md:py-12">
      <Container>
                <div className="grid items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <AccountSidebar />
          <div className="min-w-0">
            <Outlet />
          </div>
        </div>
      </Container>
    </main>
  );
}