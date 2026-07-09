"use client";

import { useState, useEffect } from "react";
import ChatBot from "./ChatBot";

type Producto = {
  id: number;
  nombre: string;
  marca: string;
  descripcion: string;
  presupuesto: string;
  necesidades: string[];
};

const presupuestoLabel: Record<string, string> = {
  ECONOMICO: "Gama Baja",
  MEDIO: "Gama media",
  PREMIUM: "Gama alta",
};
export default function Home() {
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
      <h1 className="text-3xl font-bold mb-1 text-pink-900">🧴 SkinGuide</h1>
      <p className="text-sm text-pink-700 mb-6">Tu piel, tu guía</p>
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setFiltro(null)}
          className={`px-4 py-1.5 rounded-full text-sm transition ${
            filtro === null
              ? "bg-pink-500 text-white"
              : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-100"
          }`}
        >
          Todos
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
            {n}
          </button>
        ))}
      </div>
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
              <div className="flex gap-1">
                {p.necesidades.map((n) => (
                  <span
                    key={n}
                    className="text-xs px-2 py-0.5 rounded-full bg-pink-50 text-pink-600"
                  >
                    {n.toLowerCase()}
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-700">
                {presupuestoLabel[p.presupuesto]}
              </span>
            </div>
          </div>
        ))}
      <ChatBot />
    </main>
  );
}
