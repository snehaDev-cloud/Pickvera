-- CreateTable
CREATE TABLE "Content" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "releaseYear" INTEGER NOT NULL,
    "genre" TEXT NOT NULL,
    "posterUrl" TEXT NOT NULL,
    "backdropUrl" TEXT NOT NULL,
    "synopsis" TEXT NOT NULL,
    "reviewSpoilerFree" TEXT NOT NULL,
    "reviewSpoiler" TEXT NOT NULL,
    "directorOrShowrunner" TEXT NOT NULL,
    "cast" JSONB NOT NULL,
    "country" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "ratingAuthor" REAL NOT NULL,
    "ratingImdb" REAL NOT NULL,
    "ratingUsers" REAL NOT NULL,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "runtimeLabel" TEXT,
    "certificate" TEXT,
    "seasonCount" INTEGER,
    "storyType" TEXT,
    "seriesStatus" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Season" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "contentId" TEXT NOT NULL,
    "seasonNumber" INTEGER NOT NULL,
    "ratingAuthor" REAL NOT NULL,
    "releaseYear" INTEGER NOT NULL,
    "episodeCount" INTEGER NOT NULL,
    CONSTRAINT "Season_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "ContentTag" (
    "contentId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,

    PRIMARY KEY ("contentId", "tagId"),
    CONSTRAINT "ContentTag_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ContentTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CommunityRecommendation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "voteCount" INTEGER NOT NULL DEFAULT 1,
    "lastVotedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "normalizedTitle" TEXT,
    "contentId" TEXT,
    CONSTRAINT "CommunityRecommendation_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT,
    "name" TEXT
);

-- CreateTable
CREATE TABLE "UserRating" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "scoreOutOf10" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UserRating_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "UserRating_contentId_fkey" FOREIGN KEY ("contentId") REFERENCES "Content" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Content_kind_releaseYear_idx" ON "Content"("kind", "releaseYear");

-- CreateIndex
CREATE INDEX "Content_ratingAuthor_idx" ON "Content"("ratingAuthor");

-- CreateIndex
CREATE UNIQUE INDEX "Season_contentId_seasonNumber_key" ON "Season"("contentId", "seasonNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_name_key" ON "Tag"("name");

-- CreateIndex
CREATE INDEX "CommunityRecommendation_normalizedTitle_idx" ON "CommunityRecommendation"("normalizedTitle");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "UserRating_userId_contentId_key" ON "UserRating"("userId", "contentId");
