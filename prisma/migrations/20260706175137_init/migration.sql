-- CreateEnum
CREATE TYPE "Necesidad" AS ENUM ('ACNE', 'RESEQUEDAD', 'MANCHAS', 'TEXTURA', 'SENSIBILIDAD');

-- CreateTable
CREATE TABLE "Producto" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "precio" INTEGER NOT NULL,
    "necesidades" "Necesidad"[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Producto_pkey" PRIMARY KEY ("id")
);
