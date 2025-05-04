/*
  Warnings:

  - You are about to drop the column `cpf` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `Account` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Account_cpf_key";

-- AlterTable
ALTER TABLE "Account" DROP COLUMN "cpf",
DROP COLUMN "firstName",
DROP COLUMN "lastName",
ADD COLUMN     "name" TEXT;
