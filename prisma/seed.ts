import "dotenv/config"
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import { PrismaClient } from "../lib/generated/prisma/client"
import { movies, series } from "../lib/data"
import type { Movie, Series } from "../lib/types"

const ALL_TAG_NAMES = [
  "Slow Burn",
  "Fast Paced",
  "Open Ending",
  "Satisfying Ending",
  "Dark",
  "Psychological",
  "Violent",
  "Non-Romantic",
  "Family Drama",
  "Twist Ending",
  "Mind Bending",
  "Suspenseful",
  "Gore",
  "Supernatural",
] as const

const COMMUNITY_SEED = [
  { id: "1", title: "Zodiac", voteCount: 47 },
  { id: "2", title: "Prisoners", voteCount: 42 },
  { id: "3", title: "Se7en", voteCount: 38 },
  { id: "4", title: "Gone Girl", voteCount: 35 },
  { id: "5", title: "Shutter Island", voteCount: 31 },
  { id: "6", title: "The Prestige", voteCount: 28 },
  { id: "7", title: "Nightcrawler", voteCount: 24 },
  { id: "8", title: "Sicario", voteCount: 21 },
] as const

const DEMO_USER_ID = "demo-user-seed"
const SEED_RATING_AT = new Date("2024-06-01T12:00:00.000Z")

function getClient() {
  const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db"
  const adapter = new PrismaBetterSqlite3({ url })
  return new PrismaClient({ adapter })
}

function mapStoryType(s: Series["storyType"]): "CONTINUOUS" | "ANTHOLOGY" {
  return s === "Anthology" ? "ANTHOLOGY" : "CONTINUOUS"
}

function mapSeriesStatus(s: Series["status"]): "ONGOING" | "COMPLETED" | "CANCELLED" {
  if (s === "Ongoing") return "ONGOING"
  if (s === "Cancelled") return "CANCELLED"
  return "COMPLETED"
}

async function seedTags(prisma: PrismaClient) {
  for (const name of ALL_TAG_NAMES) {
    await prisma.tag.upsert({
      where: { name },
      create: { name },
      update: {},
    })
  }
}

async function seedMovies(prisma: PrismaClient) {
  for (const m of movies) {
    await prisma.content.create({
      data: movieRow(m),
    })
  }
}

function movieRow(m: Movie) {
  const isFeatured = m.id === "the-silent-witness"
  return {
    id: m.id,
    kind: "MOVIE" as const,
    title: m.title,
    tagline: m.tagline,
    releaseYear: Number.parseInt(m.year, 10),
    genre: m.genre,
    posterUrl: m.posterUrl,
    backdropUrl: m.backdropUrl,
    synopsis: m.description,
    reviewSpoilerFree: m.spoilerFreeReview,
    reviewSpoiler: m.spoilerReview,
    directorOrShowrunner: m.director,
    cast: m.cast,
    country: m.country,
    language: m.language,
    ratingAuthor: m.ratings.author,
    ratingImdb: m.ratings.imdb,
    ratingUsers: m.ratings.users,
    isFeatured,
    runtimeLabel: m.duration,
    certificate: m.rating,
    seasonCount: null,
    storyType: null,
    seriesStatus: null,
    contentTags: {
      create: m.tags.map((name) => ({
        tag: { connect: { name } },
      })),
    },
  }
}

async function seedSeries(prisma: PrismaClient) {
  for (const s of series) {
    await prisma.content.create({
      data: {
        id: s.id,
        kind: "SERIES",
        title: s.title,
        tagline: s.tagline,
        releaseYear: Number.parseInt(s.year, 10),
        genre: s.genre,
        posterUrl: s.posterUrl,
        backdropUrl: s.backdropUrl,
        synopsis: s.description,
        reviewSpoilerFree: s.spoilerFreeReview,
        reviewSpoiler: s.spoilerReview,
        directorOrShowrunner: s.director,
        cast: s.cast,
        country: s.country,
        language: s.language,
        ratingAuthor: s.ratings.author,
        ratingImdb: s.ratings.imdb,
        ratingUsers: s.ratings.users,
        isFeatured: false,
        runtimeLabel: null,
        certificate: null,
        seasonCount: s.seasons,
        storyType: mapStoryType(s.storyType),
        seriesStatus: mapSeriesStatus(s.status),
        contentTags: {
          create: s.tags.map((name) => ({
            tag: { connect: { name } },
          })),
        },
        seasons: {
          create: s.seasonRatings.map((sr) => ({
            seasonNumber: sr.season,
            ratingAuthor: sr.rating,
            releaseYear: Number.parseInt(sr.year, 10),
            episodeCount: sr.episodes,
          })),
        },
      },
    })
  }
}

async function main() {
  const prisma = getClient()
  try {
    await prisma.userRating.deleteMany()
    await prisma.contentTag.deleteMany()
    await prisma.season.deleteMany()
    await prisma.communityRecommendation.deleteMany()
    await prisma.content.deleteMany()
    await prisma.tag.deleteMany()
    await prisma.user.deleteMany()

    await seedTags(prisma)
    await seedMovies(prisma)
    await seedSeries(prisma)

    await prisma.user.create({
      data: {
        id: DEMO_USER_ID,
        email: "demo@plotvera.local",
        name: "Demo Fan",
      },
    })

    await prisma.communityRecommendation.createMany({
      data: COMMUNITY_SEED.map((r) => ({
        id: r.id,
        title: r.title,
        voteCount: r.voteCount,
        lastVotedAt: SEED_RATING_AT,
        normalizedTitle: r.title.toLowerCase(),
      })),
    })

    await prisma.userRating.create({
      data: {
        userId: DEMO_USER_ID,
        contentId: movies[0]!.id,
        scoreOutOf10: 8.8,
        createdAt: SEED_RATING_AT,
      },
    })

    console.log("Seed completed: content, tags, seasons, community list, demo user + rating.")
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
