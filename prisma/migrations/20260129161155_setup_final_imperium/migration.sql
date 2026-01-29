-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "company" TEXT,
    "role" TEXT,
    "whatsapp" TEXT,
    "industry" TEXT,
    "teamSize" TEXT,
    "mainChallenge" TEXT NOT NULL,
    "currentProcess" TEXT,
    "aiDiagnosis" TEXT,
    "pdfReportUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "isPaid" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lead_email_key" ON "Lead"("email");
