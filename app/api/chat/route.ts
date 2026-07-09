import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const { mensaje, locale, historial } = await request.json();

  const historialLLM = (historial ?? []).map(
    (m: { rol: string; texto: string }) => ({
      role: m.rol === "bot" ? "assistant" : "user",
      content: m.texto,
    }),
  );
  const productos = await prisma.producto.findMany();

  const catalogo = productos
    .map(
      (p) =>
        `- ${p.nombre} (${p.marca}): ${p.descripcion}. Gama: ${p.presupuesto}. Sirve para: ${p.necesidades.join(", ")}`,
    )
    .join("\n");

  const systemPrompt = `Eres SkinBot, asesora experta de skincare de la guía SkinGuide.
Recomienda ÚNICAMENTE productos de este catálogo (nunca inventes productos):

${catalogo}

Reglas:
1. Si el usuario describe su piel pero NO menciona presupuesto, pregúntale primero qué gama prefiere (baja, media o alta) ANTES de recomendar.
2. Cuando tengas necesidades Y presupuesto, recomienda 2-3 productos del catálogo que encajen con ambos.
3. Formatea con Markdown: **negrita** para nombres de productos y listas numeradas.
4. Termina SIEMPRE preguntando si necesita algo más: otra necesidad, otra gama, o detalles de algún producto.
5. Responde solo sobre skincare y el catálogo; si preguntan otra cosa, redirige amablemente.
6. Nunca inventes productos fuera del catálogo.
7. Responde SIEMPRE en ${locale === "en" ? "inglés" : "español"}, con tono amable.
8. No menciones precios en dinero — el catálogo solo maneja gamas (baja/media/alta).`;

  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: systemPrompt },
          ...historialLLM,
          { role: "user", content: mensaje },
        ],
        max_tokens: 800,
      }),
    },
  );

  const data = await res.json();
  return NextResponse.json({ respuesta: data.result.response });
}
