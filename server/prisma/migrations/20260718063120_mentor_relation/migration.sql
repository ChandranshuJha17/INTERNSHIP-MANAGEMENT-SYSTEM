-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Intern" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "college" TEXT NOT NULL,
    "branch" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "projectTitle" TEXT,
    "attendance" INTEGER NOT NULL DEFAULT 0,
    "reportSubmitted" BOOLEAN NOT NULL DEFAULT false,
    "mentorRemarks" TEXT,
    "hrRemarks" TEXT,
    "rejectedReason" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "mentorId" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Intern_mentorId_fkey" FOREIGN KEY ("mentorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Intern" ("attendance", "branch", "college", "createdAt", "duration", "email", "hrRemarks", "id", "mentorId", "mentorRemarks", "name", "phone", "projectTitle", "rejectedReason", "reportSubmitted", "status", "updatedAt") SELECT coalesce("attendance", 0) AS "attendance", "branch", "college", "createdAt", "duration", "email", "hrRemarks", "id", "mentorId", "mentorRemarks", "name", "phone", "projectTitle", "rejectedReason", "reportSubmitted", "status", "updatedAt" FROM "Intern";
DROP TABLE "Intern";
ALTER TABLE "new_Intern" RENAME TO "Intern";
CREATE UNIQUE INDEX "Intern_email_key" ON "Intern"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
