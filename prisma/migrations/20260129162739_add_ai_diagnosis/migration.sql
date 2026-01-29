/*
  Warnings:

  - The `aiDiagnosis` column on the `Lead` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "absenceImpact" TEXT,
ADD COLUMN     "automationLevel" TEXT,
ADD COLUMN     "averageTicket" TEXT,
ADD COLUMN     "bottlenecks" TEXT,
ADD COLUMN     "canDoubleWithoutHiring" BOOLEAN,
ADD COLUMN     "createdByUserId" TEXT NOT NULL DEFAULT 'system',
ADD COLUMN     "manualHoursPerDay" DOUBLE PRECISION,
ADD COLUMN     "monthlyLeads" INTEGER,
ADD COLUMN     "responseTime" TEXT,
ADD COLUMN     "revenueRange" TEXT,
DROP COLUMN "aiDiagnosis",
ADD COLUMN     "aiDiagnosis" JSONB,
ALTER COLUMN "status" SET DEFAULT 'new';
