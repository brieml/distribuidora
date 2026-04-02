// src/pages/Carrito.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/firebase";

export default function Carrito() {
  const { items, removeItem, updateQty, clearCart, total, count } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const formatPrice = (p) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(p);

  const handleOrder = async () => {
    if (!user) {
      navigate("/cuenta");
      return;
    }
    setLoading(true);
    try {
      await createOrder({
        userId: user.uid,
        userEmail: user.email,
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          qty: i.qty,
          price: i.price,
        })),
        total,
      });
      clearCart();
      setSuccess(true);
    } catch (e) {
      alert("Error al procesar el pedido. Intenta de nuevo.");
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="font-display font-bold text-2xl text-gray-800 mb-2">
          ¡Pedido realizado!
        </h2>
        <p className="text-gray-500 font-sans mb-6">
          Tu pedido ha sido registrado exitosamente. Te contactaremos pronto.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-primary text-white font-bold rounded-full px-8 py-3"
        >
          Volver a la tienda
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="font-display font-bold text-xl text-gray-700 mb-2">
          Tu carrito está vacío
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          Agrega productos y haz tu pedido
        </p>
        <button
          onClick={() => navigate("/catalogo")}
          className="bg-primary text-white font-bold rounded-full px-8 py-3"
        >
          Ver productos
        </button>
      </div>
    );
  }

  return (
    <div style={{paddingBottom: '16rem'}}>
      <div className="px-4 pt-4">
        <h1 className="font-display font-bold text-xl text-gray-800 mb-4">
          Mi carrito ({count} items)
        </h1>

        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-card p-4 flex gap-3 items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 font-semibold">
                  {item.brand}
                </p>
                <p className="text-sm font-bold text-gray-800 leading-tight line-clamp-2">
                  {item.name}
                </p>
                <p className="text-primary font-bold text-sm mt-1">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-400 p-1"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                  <button
                    onClick={() =>
                      item.qty === 1
                        ? removeItem(item.id)
                        : updateQty(item.id, item.qty - 1)
                    }
                    className="text-gray-600 w-5 h-5 flex items-center justify-center font-bold"
                  >
                    −
                  </button>
                  <span className="text-gray-800 text-xs font-bold w-4 text-center">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="text-gray-600 w-5 h-5 flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 shadow-nav max-w-lg mx-auto">
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-500 font-semibold">Subtotal</span>
          <span className="font-display font-bold text-gray-800">
            {formatPrice(total)}
          </span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-500 font-semibold">Domicilio</span>
          <span className="text-green-600 font-bold text-sm">¡Gratis!</span>
        </div>
        <button
          onClick={handleOrder}
          disabled={loading}
          className="w-full bg-primary text-white font-display font-bold text-base py-4 rounded-2xl flex items-center justify-center gap-2 shadow-md hover:bg-primary-dark transition-all active:scale-95 disabled:opacity-70"
        >
          {loading ? (
            <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
              Confirmar pedido · {formatPrice(total)}
            </>
          )}
        </button>
        {/* Espaciador para asegurar visibilidad */}
        <div className="h-24" />
      </div>
    </div>
  );
}
