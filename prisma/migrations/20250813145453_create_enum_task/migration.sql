/*
  Warnings:

  - The `completed` column on the `Task` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "public"."CompletedTask" AS ENUM ('COMPLETED', 'UNCOMPLETED');

-- AlterTable
ALTER TABLE "public"."Task" DROP COLUMN "completed",
ADD COLUMN     "completed" "public"."CompletedTask" NOT NULL DEFAULT 'UNCOMPLETED';
