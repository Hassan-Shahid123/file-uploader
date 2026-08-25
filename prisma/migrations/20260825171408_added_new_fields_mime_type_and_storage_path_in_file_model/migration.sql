/*
  Warnings:

  - Added the required column `mimeType` to the `File` table without a default value. This is not possible if the table is not empty.
  - Added the required column `storagePath` to the `File` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "File" ADD COLUMN     "mimeType" TEXT NOT NULL,
ADD COLUMN     "storagePath" TEXT NOT NULL;
