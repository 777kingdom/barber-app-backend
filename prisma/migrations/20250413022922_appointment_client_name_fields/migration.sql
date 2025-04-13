/*
  Warnings:

  - Added the required column `clientFirstName` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clientLastName` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Appointment" ADD COLUMN     "clientFirstName" TEXT NOT NULL,
ADD COLUMN     "clientLastName" TEXT NOT NULL;
