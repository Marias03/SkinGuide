"use client";

import { useState, useEffect } from "react";
import ChatBot from "../ChatBot";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../LanguageSwitcher";

type Producto = {
  id: number;
  nombre: string;
  marca: string;
  descripcion: string;
  presupuesto: string;
  necesidades: string[];
};

export default function Home() {
  const t = useTranslations();
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filtro, setFiltro] = useState<string | null>(null);
  const [filtroPresupuesto, setFiltroPresupuesto] = useState<string | null>(
    null,
  );
  const necesidades = [
    "ACNE",
    "RESEQUEDAD",
    "MANCHAS",
    "TEXTURA",
    "SENSIBILIDAD",
    "ANTIEDAD",
    "GRASA",
  ];

  useEffect(() => {
    async function cargar() {
      const res = await fetch("/api/productos");
      const data = await res.json();
      setProductos(data);
    }
    cargar();
  }, []);

  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-3xl font-bold mb-1 text-pink-900">
        🧴 {t("titulo")}
      </h1>
      <p className="text-sm text-pink-700 mb-6">{t("subtitulo")}</p>

      {/* FILA 1: filtro por necesidad */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <button
          onClick={() => setFiltro(null)}
          className={`px-4 py-1.5 rounded-full text-sm transition hover:scale-105 active:scale-95 ${
            filtro === null
              ? "bg-pink-500 text-white"
              : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-100"
          }`}
        >
          {t("filtros.todos")}
        </button>
        {necesidades.map((n) => (
          <button
            key={n}
            onClick={() => setFiltro(n)}
            className={`px-4 py-1.5 rounded-full text-sm transition hover:scale-105 active:scale-95 ${
              filtro === n
                ? "bg-pink-500 text-white"
                : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-100"
            }`}
          >
            {t(`necesidades.${n}`)}
          </button>
        ))}
      </div>

      {/* FILA 2: filtro por presupuesto */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFiltroPresupuesto(null)}
          className={`px-4 py-1.5 rounded-full text-sm transition hover:scale-105 active:scale-95 ${
            filtroPresupuesto === null
              ? "bg-pink-500 text-white"
              : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-100"
          }`}
        >
          {t("filtros.cualquierPrecio")}
        </button>
        {["ECONOMICO", "MEDIO", "PREMIUM"].map((pr) => (
          <button
            key={pr}
            onClick={() => setFiltroPresupuesto(pr)}
            className={`px-4 py-1.5 rounded-full text-sm transition hover:scale-105 active:scale-95 ${
              filtroPresupuesto === pr
                ? "bg-pink-500 text-white"
                : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-100"
            }`}
          >
            {t(`presupuesto.${pr}`)}
          </button>
        ))}
      </div>

      {/* Catálogo */}
      {productos
        .filter(
          (p) =>
            (filtro === null || p.necesidades.includes(filtro)) &&
            (filtroPresupuesto === null || p.presupuesto === filtroPresupuesto),
        )
        .map((p) => (
          <div
            key={p.id}
            className="bg-white border border-pink-200 rounded-2xl p-5 mb-3 shadow-sm transition hover:scale-[1.02] hover:shadow-md animate-[fadeUp_0.4s_ease-out]"
          >
            <h2 className="font-bold text-pink-950">{p.nombre}</h2>
            <p className="text-sm text-pink-400">{p.marca}</p>
            <p className="text-pink-800 my-1">{p.descripcion}</p>
            <div className="flex justify-between items-center mt-2">
              <div className="flex gap-1 flex-wrap">
                {p.necesidades.map((n) => (
                  <span
                    key={n}
                    className="text-xs px-2 py-0.5 rounded-full bg-pink-50 text-pink-600"
                  >
                    {t(`necesidades.${n}`)}
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-700">
                {t(`presupuesto.${p.presupuesto}`)}
              </span>
            </div>
          </div>
        ))}

      <ChatBot />
      <LanguageSwitcher />
    </main>
  );
}
