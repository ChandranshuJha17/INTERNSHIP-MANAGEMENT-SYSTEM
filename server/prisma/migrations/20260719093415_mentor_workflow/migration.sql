-- AlterTable
ALTER TABLE "Intern" ADD COLUMN "acceptedAt" DATETIME;
ALTER TABLE "Intern" ADD COLUMN "certificateIssuedAt" DATETIME;
ALTER TABLE "Intern" ADD COLUMN "completedAt" DATETIME;
ALTER TABLE "Intern" ADD COLUMN "rejectedAt" DATETIME;
ALTER TABLE "Intern" ADD COLUMN "rejectedBy" INTEGER;
