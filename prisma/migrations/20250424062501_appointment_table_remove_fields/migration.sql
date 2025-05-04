/*
  Warnings:

  - You are about to drop the column `clientFirstName` on the `Appointment` table. All the data in the column will be lost.
  - You are about to drop the column `clientLastName` on the `Appointment` table. All the data in the column will be lost.
  - Added the required column `clientName` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "clientFirstName",
DROP COLUMN "clientLastName",
ADD COLUMN     "clientName" TEXT NOT NULL;
