// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import PromoBanner from "../components/PromoBanner";
import SectionHeader from "../components/SectionHeader";
import ProductCard from "../components/ProductCard";
import { CATEGORIES, BRANDS, MOCK_PRODUCTS } from "../services/mockData";

export default function Home() {
  const navigate = useNavigate();
  const recentProducts = MOCK_PRODUCTS.slice(0, 4);
  const featuredProducts = MOCK_PRODUCTS.slice(4, 8);

  return (
    <div className="pb-24">
      <PromoBanner />

      {/* Volver a pedir */}
      <SectionHeader title="Volver a pedir" linkTo="/pedidos" />
      <div className="flex gap-3 px-4 overflow-x-auto pb-1 scrollbar-hide">
        {recentProducts.map((p) => (
          <div key={p.id} className="min-w-[110px] flex flex-col items-center gap-1">
            <div className="relative">
              <img
                src={p.image}
                alt={p.name}
                className="w-20 h-20 rounded-xl object-cover shadow-card"
              />
              <button
                onClick={() => navigate(`/catalogo`)}
                className="absolute -bottom-2 -right-2 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center shadow"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
            <p className="text-[10px] font-semibold text-gray-500 text-center leading-tight line-clamp-2">
              {p.brand}
            </p>
            <p className="text-[11px] text-gray-700 text-center font-bold leading-tight line-clamp-2">
              {p.name}
            </p>
          </div>
        ))}
      </div>

      {/* Marcas */}
      <SectionHeader title="Marcas" linkTo="/catalogo" />
      <div className="flex gap-3 px-4 overflow-x-auto pb-1 scrollbar-hide">
        {BRANDS.map((b) => (
          <button
            key={b.id}
            onClick={() => navigate(`/catalogo?brand=${b.id}`)}
            className="min-w-[72px] h-14 rounded-xl flex items-center justify-center shadow-card bg-white border border-gray-100 px-3"
          >
            <span
              className="text-xs font-display font-bold"
              style={{ color: b.color }}
            >
              {b.name}
            </span>
          </button>
        ))}
      </div>

      {/* Categorías */}
      <SectionHeader title="Categorías" linkTo="/catalogo" />
      <div className="grid grid-cols-4 gap-3 px-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => navigate(`/catalogo?cat=${cat.id}`)}
            className="bg-white rounded-2xl shadow-card p-3 flex flex-col items-center gap-1 hover:bg-primary/5 transition-colors active:scale-95"
          >
            <span className="text-2xl">{cat.emoji}</span>
            <span className="text-[10px] font-semibold text-gray-600 text-center leading-tight">
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* Destacados */}
      <SectionHeader title="Productos destacados" linkTo="/catalogo" />
      <div className="grid grid-cols-2 gap-3 px-4">
        {featuredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
