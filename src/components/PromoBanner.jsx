// src/components/PromoBanner.jsx
import React, { useState, useEffect } from "react";
import { PROMOTIONS } from "../services/mockData";

export default function PromoBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % PROMOTIONS.length),
      3500
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-2xl mx-4 mt-3 shadow-card">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {PROMOTIONS.map((promo) => (
          <div
            key={promo.id}
            className={`min-w-full bg-gradient-to-r ${promo.bg} p-5 flex items-center gap-4`}
          >
            <span className="text-5xl">{promo.emoji}</span>
            <div>
              <p className="text-white font-display font-bold text-base leading-tight">
                {promo.title}
              </p>
              <p className="text-white/80 text-sm font-sans mt-1">
                {promo.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {PROMOTIONS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? "bg-white w-4" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
