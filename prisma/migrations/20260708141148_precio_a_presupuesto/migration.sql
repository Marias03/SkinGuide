/*
  Warnings:

  - You are about to drop the column `precio` on the `Producto` table. All the data in the column will be lost.
  - Added the required column `presupuesto` to the `Producto` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Presupuesto" AS ENUM ('ECONOMICO', 'MEDIO', 'PREMIUM');

-- AlterTable
ALTER TABLE "Producto" DROP COLUMN "precio",
ADD COLUMN     "presupuesto" "Presupuesto" NOT NULL;
