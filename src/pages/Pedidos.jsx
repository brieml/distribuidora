import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { listenOrders } from "../services/firebase";
import { MOCK_PRODUCTS } from "../services/mockData";
import ProductCard from "../components/ProductCard";

const STATUS_LABEL = {
  pending: { label: "Pendiente", color: "bg-yellow-100 text-yellow-700" },
  confirmed: { label: "Confirmado", color: "bg-blue-100 text-blue-700" },
  delivered: { label: "Entregado", color: "bg-green-100 text-green-700" },
  cancelled: { label: "Cancelado", color: "bg-red-100 text-red-700" },
};

export default function Pedidos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const unsub = listenOrders(
      user.uid,
      (data) => {
        setOrders(data);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Error en pedidos:", err);
        setError("No se pudieron cargar tus pedidos");
        setLoading(false);
      }
    );

    // Cleanup del listener al desmontar
    return () => {
      if (unsub && typeof unsub === "function") unsub();
    };
  }, [user]);

  const formatPrice = (p) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(p);

  const formatDate = (ts) => {
    if (!ts) return "";
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 text-center">
        <div className="text-6xl mb-4">🔐</div>
        <h2 className="font-display font-bold text-xl text-gray-700 mb-2">
          Inicia sesión para ver tus pedidos
        </h2>
        <p className="text-gray-400 text-sm mb-6">
          Accede a tu historial de compras
        </p>
        <button
          onClick={() => navigate("/cuenta")}
          className="bg-primary text-white font-bold rounded-full px-8 py-3"
        >
          Iniciar sesión
        </button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="px-4 pt-5">
        <h1 className="font-display font-bold text-2xl text-gray-800 mb-1">
          🔄 Volver a pedir
        </h1>
        <p className="text-gray-400 text-sm mb-5">Tu historial de pedidos</p>

        {/* Estado: Cargando */}
        {loading ? (
          <div className="flex justify-center pt-20">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error ? (
          /* Estado: Error */
          <div className="text-center py-16">
            <p className="text-5xl mb-4">⚠️</p>
            <p className="font-bold text-gray-600 mb-2">{error}</p>
            <p className="text-gray-400 text-sm mb-6">
              Intenta recargar la página o verifica tu conexión
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary text-white font-bold rounded-full px-8 py-3"
            >
              Reintentar
            </button>
          </div>
        ) : orders.length === 0 ? (
          /* Estado: Sin pedidos */
          <div className="text-center py-16">
            <p className="text-5xl mb-4">📦</p>
            <p className="font-bold text-gray-600 mb-2">No tienes pedidos aún</p>
            <p className="text-gray-400 text-sm mb-6">
              Haz tu primer pedido y aparecerá aquí
            </p>
            <button
              onClick={() => navigate("/catalogo")}
              className="bg-primary text-white font-bold rounded-full px-8 py-3"
            >
              Explorar productos
            </button>
          </div>
        ) : (
          /* Estado: Lista de pedidos */
          <div className="flex flex-col gap-4">
            {orders.map((order) => {
              const status = STATUS_LABEL[order.status] || STATUS_LABEL.pending;
              return (
                <div key={order.id} className="bg-white rounded-2xl shadow-card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-[11px] text-gray-400 font-semibold">
                        Pedido #{order.id?.slice(-6).toUpperCase() || "N/A"}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${status.color}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 mb-3">
                    {order.items?.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-gray-700 font-semibold">
                          {item.qty}× {item.name}
                        </span>
                        <span className="text-gray-500">
                          {formatPrice(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                    <span className="text-gray-500 text-sm font-semibold">Total</span>
                    <span className="text-primary font-display font-bold">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Quick reorder from catalog */}
        <h2 className="font-display font-bold text-lg text-gray-800 mt-8 mb-3">
          🛍️ Productos frecuentes
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {MOCK_PRODUCTS.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}