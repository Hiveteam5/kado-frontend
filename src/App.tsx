import { Route, Routes, useNavigate } from "react-router-dom";

import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HomePage } from "@/pages/HomePage";
import { ProductPage } from "@/pages/ProductPage";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-16 text-cocoa lg:px-10">
      <h1 className="text-3xl">{title}</h1>
    </main>
  );
}

export default function App() {
  const navigate = useNavigate();

  /* البحث بيروح للرئيسية مع الكلمة بالرابط: /?q=كيكة */
  const handleSearch = (q: string) =>
    navigate(q ? `/?q=${encodeURIComponent(q)}` : "/", { replace: true });

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-mist font-sans">
      <Header
        cartCount={2}
        onSearch={handleSearch}
        onCartClick={() => console.log("cart")}
        onLoginClick={() => console.log("login")}
      />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/favorites" element={<Placeholder title="المفضلة" />} />
        <Route path="/orders" element={<Placeholder title="طلباتي" />} />
      </Routes>

      <Footer />
      <BottomNav />
    </div>
  );
}