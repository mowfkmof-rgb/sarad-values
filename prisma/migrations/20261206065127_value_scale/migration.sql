-- CreateEnum
CREATE TYPE "AssessmentKind" AS ENUM ('PRE', 'POST');

-- CreateEnum
CREATE TYPE "AssessmentVersion" AS ENUM ('PARENT', 'SELF');

-- AlterTable
ALTER TABLE "Application" ADD COLUMN     "postOpenedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Assessment" (
    "id" TEXT NOT NULL,
    "applicationId" TEXT NOT NULL,
    "kind" "AssessmentKind" NOT NULL,
    "version" "AssessmentVersion" NOT NULL,
    "ageAtTest" INTEGER NOT NULL,
    "answers" JSONB NOT NULL,
    "scores" JSONB NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Assessment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Assessment_applicationId_kind_key" ON "Assessment"("applicationId", "kind");

-- AddForeignKey
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE CASCADE ON UPDATE CASCADE;
