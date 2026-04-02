// src/pages/Catalogo.jsx
import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SectionHeader from "../components/SectionHeader";
import { MOCK_PRODUCTS, CATEGORIES } from "../services/mockData";

export default function Catalogo() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("cat") || "all";
  const initialQ = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [search, setSearch] = useState(initialQ);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    if (initialQ) setSearch(initialQ);
    if (initialCat !== "all") setActiveCategory(initialCat);
  }, [initialQ, initialCat]);

  const filtered = useMemo(() => {
    let list = [...MOCK_PRODUCTS];
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price_asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "discount") list.sort((a, b) => b.discount - a.discount);
    return list;
  }, [activeCategory, search, sortBy]);

  return (
    <div className="pb-24">
      <div className="px-4 pt-4">
        {/* Search inline */}
        <div className="relative mb-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full rounded-full py-2.5 pl-10 pr-4 text-sm bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
          />
          <svg className="absolute left-3 top-3 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        {/* Sort */}
        <div className="flex gap-2 mb-3">
          {[
            { value: "default", label: "Relevante" },
            { value: "price_asc", label: "Menor precio" },
            { value: "price_desc", label: "Mayor precio" },
            { value: "discount", label: "Descuentos" },
          ].map((s) => (
            <button
              key={s.value}
              onClick={() => setSortBy(s.value)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap transition-all ${
                sortBy === s.value
                  ? "bg-primary text-white"
                  : "bg-white text-gray-500 border border-gray-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories scroll */}
      <div className="flex gap-2 px-4 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setActiveCategory("all")}
          className={`min-w-fit text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${
            activeCategory === "all"
              ? "bg-primary text-white"
              : "bg-white text-gray-500 border border-gray-200"
          }`}
        >
          🛍️ Todos
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`min-w-fit text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? "bg-primary text-white"
                : "bg-white text-gray-500 border border-gray-200"
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="px-4 pt-2">
        <p className="text-xs text-gray-400 font-semibold mb-3">
          {filtered.length} productos encontrados
        </p>
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-500 font-semibold">No se encontraron productos</p>
            <p className="text-gray-400 text-sm">Intenta con otro término</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
