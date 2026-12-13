import { Route, Routes, useNavigate } from "react-router-dom";

import { BottomNav } from "@/components/layout/BottomNav";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useCart } from "@/hooks/useCart";
import { CartPage } from "@/pages/CartPage";
import { HomePage } from "@/pages/HomePage";
import { ProductPage } from "@/pages/ProductPage";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="flex-1 py-16 text-cocoa">
      <Container>
        <h1 className="text-3xl">{title}</h1>
      </Container>
    </main>
  );
}

export default function App() {
  const navigate = useNavigate();
  const { itemCount } = useCart();

  /* البحث بيروح للرئيسية مع الكلمة بالرابط: /?q=كيكة */
  const handleSearch = (q: string) =>
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/", { replace: true });

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-mist font-sans">
      <Header
        cartCount={itemCount}
        onSearch={handleSearch}
        onCartClick={() => navigate("/cart")}
        onLoginClick={() => console.log("login")}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/favorites" element={<Placeholder title="المفضلة" />} />
        <Route path="/orders" element={<Placeholder title="طلباتي" />} />
      </Routes>

      <Footer />
      <BottomNav />
    </div>
  );
}