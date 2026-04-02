// src/components/SectionHeader.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function SectionHeader({ title, linkTo }) {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between px-4 pt-5 pb-2">
      <h2 className="font-display font-bold text-gray-800 text-base">{title}</h2>
      {linkTo && (
        <button
          onClick={() => navigate(linkTo)}
          className="text-primary text-sm font-semibold font-sans flex items-center gap-1"
        >
          Ver más
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>
  );
}
