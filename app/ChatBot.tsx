"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { useTranslations, useLocale } from "next-intl";

type Mensaje = {
  rol: "user" | "bot";
  texto: string;
};

export default function ChatBot() {
  const t = useTranslations("chat");
  const locale = useLocale();
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([
    {
      rol: "bot",
      texto: t("saludo"),
    },
  ]);
  const [input, setInput] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar() {
    if (!input.trim()) return;

    const miMensaje = input;
    setMensajes((prev) => [...prev, { rol: "user", texto: miMensaje }]);
    setInput("");
    setCargando(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensaje: miMensaje, locale, historial: mensajes }),
    });
    const data = await res.json();

    setMensajes((prev) => [...prev, { rol: "bot", texto: data.respuesta }]);
    setCargando(false);
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setAbierto(!abierto)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-pink-500 text-white text-2xl shadow-lg hover:scale-110 transition z-50"
      >
        {abierto ? "✕" : "💬"}
      </button>

      {/* Ventana del chat */}
      {abierto && (
        <div className="fixed bottom-24 right-6 w-96 h-[32rem] bg-white rounded-2xl border border-pink-200 shadow-xl flex flex-col overflow-hidden z-50">
          <div className="bg-pink-500 text-white px-4 py-3 font-bold">
            {t("titulo")}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {mensajes.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                  m.rol === "user"
                    ? "bg-pink-500 text-white ml-auto"
                    : "bg-pink-50 text-pink-900"
                }`}
              >
                {m.rol === "bot" ? (
                  <div className="prose prose-sm prose-pink max-w-none [&_p]:my-2 [&_ol]:my-2 [&_li]:my-2 [&_li]:leading-relaxed">
                    <ReactMarkdown>{m.texto}</ReactMarkdown>
                  </div>
                ) : (
                  m.texto
                )}
              </div>
            ))}
            {cargando && (
              <div className="text-pink-400 text-sm">{t("pensando")}</div>
            )}
          </div>

          <div className="p-2 border-t border-pink-100 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && enviar()}
              placeholder={t("placeholder")}
              className="flex-1 px-3 py-2 rounded-full border border-pink-200 text-sm text-pink-900 outline-none focus:border-pink-400"
            />
            <button
              onClick={enviar}
              className="px-4 rounded-full bg-pink-200 text-white text-sm"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
