import { Route, Routes } from "react-router-dom";

import { BottomNav } from "@/components/layout/BottomNav";
import { Header } from "@/components/layout/Header";

function Placeholder({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-[1360px] px-4 py-16 text-cocoa lg:px-10">
      <h1 className="text-3xl">{title}</h1>
    </main>
  );
}

export default function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-white pb-20 font-sans lg:pb-0">
      <Header
        cartCount={2}
        onSearch={(q) => console.log("search:", q)}
        onCartClick={() => console.log("cart")}
        onLoginClick={() => console.log("login")}
      />
      <Routes>
        <Route path="/" element={<Placeholder title="الرئيسية" />} />
        <Route path="/favorites" element={<Placeholder title="المفضلة" />} />
        <Route path="/orders" element={<Placeholder title="طلباتي" />} />
      </Routes>
      <BottomNav />
    </div>
  );
}