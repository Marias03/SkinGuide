"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function cambiar(nuevoLocale: string) {
    // Reemplaza el locale actual en la ruta: /es/... → /en/...
    const nuevaRuta = pathname.replace(`/${locale}`, `/${nuevoLocale}`);
    router.push(nuevaRuta);
  }

  return (
    <div className="fixed top-6 right-6 flex gap-1 bg-white border border-pink-200 rounded-full p-1 shadow-sm z-50">
      {["es", "en"].map((l) => (
        <button
          key={l}
          onClick={() => cambiar(l)}
          className={`px-3 py-1 rounded-full text-sm font-bold transition ${
            locale === l
              ? "bg-pink-500 text-white"
              : "text-pink-600 hover:bg-pink-100"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
