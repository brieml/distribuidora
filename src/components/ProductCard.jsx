// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem, items, updateQty, removeItem } = useCart();
  const cartItem = items.find((i) => i.id === product.id);

  const discountedPrice = product.discount
    ? Math.round(product.price * (1 - product.discount / 100))
    : product.price;

  const formatPrice = (p) =>
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(p);

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden flex flex-col transition-transform hover:scale-[1.02] active:scale-95">
      {/* Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-32 object-cover"
          loading="lazy"
        />
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">
          {product.brand}
        </p>
        <p className="text-sm font-bold text-gray-800 leading-tight line-clamp-2 font-display">
          {product.name}
        </p>

        <div className="mt-auto pt-2 flex items-end justify-between">
          <div>
            <p className="text-primary font-bold text-base font-display">
              {formatPrice(discountedPrice)}
            </p>
            {product.discount > 0 && (
              <p className="text-gray-400 text-[11px] line-through">
                {formatPrice(product.price)}
              </p>
            )}
          </div>

          {/* Cart control */}
          {!cartItem ? (
            <button
              onClick={() => addItem({ ...product, price: discountedPrice })}
              className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:bg-primary-dark transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          ) : (
            <div className="flex items-center gap-1 bg-primary rounded-full px-2 py-1">
              <button
                onClick={() =>
                  cartItem.qty === 1
                    ? removeItem(product.id)
                    : updateQty(product.id, cartItem.qty - 1)
                }
                className="text-white w-5 h-5 flex items-center justify-center"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <span className="text-white text-xs font-bold w-4 text-center">
                {cartItem.qty}
              </span>
              <button
                onClick={() => updateQty(product.id, cartItem.qty + 1)}
                className="text-white w-5 h-5 flex items-center justify-center"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
