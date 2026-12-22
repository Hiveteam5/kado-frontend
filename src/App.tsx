import {
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { AccountLayout } from "@/components/account/AccountLayout";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CheckoutProvider } from "@/context/CheckoutProvider";
import { useCart } from "@/hooks/useCart";
import { AdminOrderDetailsPage } from "@/pages/admin/AdminOrderDetailsPage";
import { AdminOrdersPage } from "@/pages/admin/AdminOrdersPage";
import { AdminPaymentsPage } from "@/pages/admin/AdminPaymentsPage";
import { CartPage } from "@/pages/CartPage";
import { ConfirmationPage } from "@/pages/ConfirmationPage";
import { FavoritesPage } from "@/pages/FavoritesPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { OrderDetailsPage } from "@/pages/OrderDetailsPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { PaymentPage } from "@/pages/PaymentPage";
import { ProductPage } from "@/pages/ProductPage";
import { RecipientPage } from "@/pages/RecipientPage";

/* الهيدر والفوتر وشريط التنقل: لكل الصفحات إلا الدخول والأدمن */
function SiteLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemCount } = useCart();

  /* البحث بيروح للرئيسية مع الكلمة بالرابط: /?q=كيكة */
  const handleSearch = (q: string) =>
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/", { replace: true });

  /* بعد الدخول بنرجّع الزبون للصفحة اللي كان فيها */
  const handleLogin = () => {
    const here = `${location.pathname}${location.search}`;
    navigate(`/login?next=${encodeURIComponent(here)}`);
  };

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-cream font-sans">
      <ScrollToTop />

      <Header
        cartCount={itemCount}
        onSearch={handleSearch}
        onCartClick={() => navigate("/cart")}
        onLoginClick={handleLogin}
      />

      <CheckoutProvider>
        <Outlet />
      </CheckoutProvider>

      <Footer />
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <div dir="rtl" className="font-sans">
            <LoginPage />
          </div>
        }
      />

      {/* الأدمن: بدون هيدر الموقع. الحماية بالـ AdminGuard والسيرفر بيتحقق كمان */}
      <Route
        path="/admin"
        element={
          <div dir="rtl" className="font-sans">
            <AdminGuard />
          </div>
        }
      >
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="orders" replace />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="orders/:code" element={<AdminOrderDetailsPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
        </Route>
      </Route>

      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout/recipient" element={<RecipientPage />} />
        <Route path="/checkout/payment" element={<PaymentPage />} />
        <Route path="/checkout/payment/:code" element={<PaymentPage />} />
        <Route
          path="/checkout/confirmation/:code"
          element={<ConfirmationPage />}
        />

        <Route element={<AccountLayout />}>
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:code" element={<OrderDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Route>
      </Route>
    </Routes>
  );
}