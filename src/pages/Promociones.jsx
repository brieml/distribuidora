// src/pages/Promociones.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { PROMOTIONS, MOCK_PRODUCTS } from "../services/mockData";
import ProductCard from "../components/ProductCard";

export default function Promociones() {
  const navigate = useNavigate();
  const discounted = MOCK_PRODUCTS.filter((p) => p.discount > 0);

  return (
    <div className="pb-24">
      <div className="px-4 pt-5">
        <h1 className="font-display font-bold text-2xl text-gray-800 mb-1">
          🎉 Promociones
        </h1>
        <p className="text-gray-400 text-sm mb-5">Ofertas exclusivas para ti</p>

        {/* Promo cards */}
        <div className="flex flex-col gap-4 mb-6">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className={`rounded-2xl bg-gradient-to-r ${promo.bg} p-5 flex items-center gap-4 shadow-card`}
            >
              <span className="text-5xl">{promo.emoji}</span>
              <div>
                <p className="text-white font-display font-bold text-base leading-tight">
                  {promo.title}
                </p>
                <p className="text-white/80 text-sm font-sans mt-1">
                  {promo.subtitle}
                </p>
                <button
                  onClick={() => navigate("/catalogo")}
                  className="mt-3 bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full backdrop-blur-sm hover:bg-white/30 transition-all"
                >
                  Ver productos →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Discounted products */}
        <h2 className="font-display font-bold text-lg text-gray-800 mb-3">
          🏷️ Productos con descuento
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {discounted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
