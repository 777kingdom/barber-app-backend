/*
  Warnings:

  - Added the required column `accountId` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "accountId" TEXT NOT NULL;
