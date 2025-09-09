/*
  Warnings:

  - You are about to drop the column `content` on the `Post` table. All the data in the column will be lost.
  - Added the required column `image` to the `Post` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Post" DROP COLUMN "content",
DROP COLUMN "image",
ADD COLUMN     "image" JSONB NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "isPublic" BOOLEAN NOT NULL DEFAULT true;
