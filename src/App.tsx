import { Outlet, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import { AccountLayout } from "@/components/account/AccountLayout";
import { BottomNav } from "@/components/layout/BottomNav";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CheckoutProvider } from "@/context/CheckoutProvider";
import { useCart } from "@/hooks/useCart";
import { CartPage } from "@/pages/CartPage";
import { ConfirmationPage } from "@/pages/ConfirmationPage";
import { HomePage } from "@/pages/HomePage";
import { LoginPage } from "@/pages/LoginPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { PaymentPage } from "@/pages/PaymentPage";
import { ProductPage } from "@/pages/ProductPage";
import { RecipientPage } from "@/pages/RecipientPage";
import { OrderDetailsPage } from "@/pages/OrderDetailsPage";
import { FavoritesPage } from "@/pages/FavoritesPage";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="flex-1 py-16 text-cocoa">
      <Container>
        <h1 className="text-3xl">{title}</h1>
      </Container>
    </main>
  );
}

/* الهيدر والفوتر وشريط التنقل: لكل الصفحات إلا الدخول */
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
    <div dir="rtl" className="flex min-h-screen flex-col bg-mist font-sans">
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
          <Route
            path="/orders/:code"
                        element={<OrderDetailsPage />}
          />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Route>
      </Route>
    </Routes>
  );
}