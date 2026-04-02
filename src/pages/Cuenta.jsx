import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser, registerUser } from "../services/firebase";
import { useNavigate } from "react-router-dom";

export default function Cuenta() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    phone: "",
    address: "" 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    
    if (!form.email || !form.password) {
      setError("Por favor completa email y contraseña.");
      return;
    }
    
    if (mode === "register" && !form.name) {
      setError("Ingresa tu nombre completo.");
      return;
    }
    
    setLoading(true);
    
    try {
      if (mode === "login") {
        await loginUser(form.email, form.password);
      } else {
        // Datos adicionales para compras
        const additionalData = {
          phone: form.phone || "",
          address: form.address || "",
          role: "customer",
        };
        
        await registerUser(form.email, form.password, form.name, additionalData);
      }
      navigate("/");
    } catch (e) {
      const msg = {
        "auth/user-not-found": "Usuario no encontrado.",
        "auth/wrong-password": "Contraseña incorrecta.",
        "auth/email-already-in-use": "Este email ya está registrado.",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
        "auth/invalid-email": "Email inválido.",
        "auth/invalid-credential": "Credenciales inválidas.",
      };
      setError(msg[e.code] || "Ocurrió un error. Intenta de nuevo.");
    }
    setLoading(false);
  };

  // 👇 VISTA CUANDO EL USUARIO YA ESTÁ LOGUEADO (sin cambios)
  if (user) {
    return (
      <div className="pb-24 px-4 pt-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-3 shadow-lg">
            <span className="text-white font-display font-bold text-3xl">
              {(user.displayName || user.email)[0].toUpperCase()}
            </span>
          </div>
          <h2 className="font-display font-bold text-xl text-gray-800">
            {user.displayName || "Mi cuenta"}
          </h2>
          <p className="text-gray-400 text-sm">{user.email}</p>
        </div>

        {[
          {
            icon: "📦",
            label: "Mis pedidos",
            sub: "Ver historial de compras",
            action: () => navigate("/pedidos"),
          },
          {
            icon: "🏷️",
            label: "Promociones",
            sub: "Ofertas disponibles",
            action: () => navigate("/promociones"),
          },
          {
            icon: "❓",
            label: "Ayuda",
            sub: "Preguntas frecuentes",
            action: () => navigate("/ayuda"),
          },
        ].map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="w-full bg-white rounded-2xl shadow-card p-4 flex items-center gap-4 mb-3 hover:bg-primary/5 transition-colors"
          >
            <span className="text-2xl">{item.icon}</span>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-sm">{item.label}</p>
              <p className="text-gray-400 text-xs">{item.sub}</p>
            </div>
            <svg className="w-5 h-5 text-gray-300 ml-auto" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ))}

        <button
          onClick={() => { logout(); navigate("/"); }}
          className="w-full mt-4 border-2 border-red-200 text-red-500 font-bold rounded-2xl py-4 hover:bg-red-50 transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    );
  }

  // 👇 FORMULARIO DE LOGIN/REGISTRO ACTUALIZADO
  return (
    <div className="pb-24 px-4 pt-8 max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-3 shadow-lg">
          <span className="text-white font-display font-bold text-2xl">DR</span>
        </div>
        <h1 className="font-display font-bold text-2xl text-gray-800">
          {mode === "login" ? "¡Bienvenido!" : "Crear cuenta"}
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          {mode === "login"
            ? "Inicia sesión para continuar"
            : "Únete a Distribuidora, tu deposito de confianza"}
        </p>
      </div>

      <div className="flex bg-gray-100 rounded-full p-1 mb-6">
        {["login", "register"].map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); setError(""); }}
            className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${
              mode === m ? "bg-white text-primary shadow-sm" : "text-gray-400"
            }`}
          >
            {m === "login" ? "Iniciar sesión" : "Registrarse"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {mode === "register" && (
          <>
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1 block">
                Nombre completo *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1 block">
                Teléfono (opcional)
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+54 9 11 1234 5678"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            
            <div>
              <label className="text-xs font-bold text-gray-600 mb-1 block">
                Dirección de entrega (opcional)
              </label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Calle, número, localidad"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </>
        )}

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1 block">
            Correo electrónico *
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-600 mb-1 block">
            Contraseña *
          </label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            minLength={6}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary text-white font-display font-bold py-4 rounded-2xl mt-2 flex items-center justify-center gap-2 shadow-md hover:bg-primary-dark transition-all active:scale-95 disabled:opacity-70"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : mode === "login" ? (
            "Iniciar sesión"
          ) : (
            "Crear cuenta"
          )}
        </button>
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        Al continuar aceptas nuestros{" "}
        <span className="text-primary font-semibold">Términos y condiciones</span>
      </p>
    </div>
  );
}