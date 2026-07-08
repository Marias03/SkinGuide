import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/productos → devuelve todos los productos
export async function GET() {
  const productos = await prisma.producto.findMany();
  return NextResponse.json(productos);
}

// POST /api/productos → crea un producto
export async function POST(request: Request) {
  const body = await request.json();

  const nuevo = await prisma.producto.create({
    // 👈 hueco A: ¿qué método?
    data: {
      nombre: body.nombre,
      marca: body.marca,
      descripcion: body.descripcion,
      presupuesto: body.presupuesto,
      necesidades: body.necesidades,
    },
  });

  return NextResponse.json(nuevo, { status: 201 }); // 👈 pregunta 2
}
