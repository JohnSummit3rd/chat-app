/*
  Warnings:

  - Added the required column `breakTime` to the `Room` table without a default value. This is not possible if the table is not empty.
  - Added the required column `focusTime` to the `Room` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subject` to the `Room` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "RoomPrivacy" AS ENUM ('PUBLIC', 'PRIVATE');

-- AlterTable
ALTER TABLE "Room" ADD COLUMN     "breakTime" INTEGER NOT NULL,
ADD COLUMN     "focusTime" INTEGER NOT NULL,
ADD COLUMN     "privacy" "RoomPrivacy" NOT NULL DEFAULT 'PUBLIC',
ADD COLUMN     "subject" TEXT NOT NULL;
