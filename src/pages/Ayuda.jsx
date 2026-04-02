// src/pages/Ayuda.jsx
import React, { useState } from "react";

const FAQS = [
  {
    q: "¿Cuál es el horario de atención?",
    a: "Estamos disponibles de lunes a sábado de 7:00 AM a 8:00 PM y domingos de 8:00 AM a 6:00 PM.",
  },
  {
    q: "¿Hacen domicilios?",
    a: "Sí, hacemos domicilios dentro de Corozal. El tiempo de entrega es de 30 a 60 minutos dependiendo de la distancia.",
  },
  {
    q: "¿Cuál es el pedido mínimo para domicilio?",
    a: "El pedido mínimo para domicilio es de $20.000 COP. Por compras mayores a $50.000 el domicilio es gratis.",
  },
  {
    q: "¿Qué medios de pago aceptan?",
    a: "Aceptamos efectivo, transferencias bancarias, Nequi y Daviplata.",
  },
  {
    q: "¿Puedo devolver un producto?",
    a: "Sí, aceptamos devoluciones dentro de las primeras 24 horas si el producto está en mal estado o dañado.",
  },
  {
    q: "¿Cómo hago seguimiento a mi pedido?",
    a: "Puedes ver el estado de tu pedido en la sección 'Volver a pedir' dentro de tu cuenta.",
  },
];

export default function Ayuda() {
  const [open, setOpen] = useState(null);

  return (
    <div className="pb-24 px-4 pt-5">
      <h1 className="font-display font-bold text-2xl text-gray-800 mb-1">
        ❓ Ayuda
      </h1>
      <p className="text-gray-400 text-sm mb-6">
        Preguntas frecuentes y soporte
      </p>

      {/* Contact */}
      <div className="bg-primary rounded-2xl p-5 mb-6 flex items-center gap-4">
        <span className="text-4xl">📞</span>
        <div>
          <p className="text-white font-display font-bold">¿Necesitas ayuda?</p>
          <p className="text-blue-200 text-sm">Llámanos o escríbenos</p>
          <a
            href="https://wa.me/573001234567"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block bg-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full"
          >
            WhatsApp →
          </a>
        </div>
      </div>

      {/* FAQs */}
      <h2 className="font-display font-bold text-lg text-gray-800 mb-4">
        Preguntas frecuentes
      </h2>
      <div className="flex flex-col gap-3">
        {FAQS.map((faq, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-card overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-left"
            >
              <span className="text-sm font-bold text-gray-800 pr-4">
                {faq.q}
              </span>
              <svg
                className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                  open === i ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            {open === i && (
              <div className="px-4 pb-4">
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Store info */}
      <div className="mt-6 bg-white rounded-2xl shadow-card p-4">
        <h3 className="font-display font-bold text-gray-800 mb-3">
          📍 Encuéntranos
        </h3>
        <p className="text-gray-600 text-sm mb-1">
          <strong>Dirección:</strong> CR 32 C 34 A 21, Corozal, Sucre
        </p>
        <p className="text-gray-600 text-sm mb-1">
          <strong>Teléfono:</strong> 300 123 4567
        </p>
        <p className="text-gray-600 text-sm">
          <strong>Email:</strong> Distribuidora@gmail.com
        </p>
      </div>
    </div>
  );
}
