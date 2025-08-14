/*
  Warnings:

  - The values [UNCOMPLETED] on the enum `CompletedTask` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."CompletedTask_new" AS ENUM ('INCOMPLETE', 'PENDING', 'COMPLETED');
ALTER TABLE "public"."Task" ALTER COLUMN "completed" DROP DEFAULT;
ALTER TABLE "public"."Task" ALTER COLUMN "completed" TYPE "public"."CompletedTask_new" USING ("completed"::text::"public"."CompletedTask_new");
ALTER TYPE "public"."CompletedTask" RENAME TO "CompletedTask_old";
ALTER TYPE "public"."CompletedTask_new" RENAME TO "CompletedTask";
DROP TYPE "public"."CompletedTask_old";
ALTER TABLE "public"."Task" ALTER COLUMN "completed" SET DEFAULT 'PENDING';
COMMIT;

-- AlterTable
ALTER TABLE "public"."Task" ALTER COLUMN "completed" SET DEFAULT 'PENDING';
