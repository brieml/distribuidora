// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Header from "./components/Header";
import BottomNav from "./components/BottomNav";

import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Carrito from "./pages/Carrito";
import Promociones from "./pages/Promociones";
import Pedidos from "./pages/Pedidos";
import Ayuda from "./pages/Ayuda";
import Cuenta from "./pages/Cuenta";

const PAGE_TITLES = {
  "/": "Tienda",
  "/catalogo": "Catálogo",
  "/carrito": "Mi Carrito",
  "/promociones": "Promociones",
  "/pedidos": "Mis Pedidos",
  "/ayuda": "Ayuda",
  "/cuenta": "Mi Cuenta",
};

function AppLayout() {
  const location = useLocation();
  const showSearch = ["/", "/catalogo"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-surface max-w-lg mx-auto relative">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/promociones" element={<Promociones />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/ayuda" element={<Ayuda />} />
          <Route path="/cuenta" element={<Cuenta />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
