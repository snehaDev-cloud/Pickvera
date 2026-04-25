import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Globe, Tv } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RatingsGroup } from "@/components/rating-badge"
import { TagList } from "@/components/tag-chip"
import { SpoilerSection } from "@/components/spoiler-section"
import { UserRatingForm } from "@/components/user-rating-form"
import { SeasonRatings } from "@/components/season-ratings"
import { Button } from "@/components/ui/button"
import { getSeriesById, series } from "@/lib/data"

export function generateStaticParams() {
  return series.map((s) => ({
    id: s.id,
  }))
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function SeriesDetailPage({ params }: PageProps) {
  const { id } = await params
  const seriesData = getSeriesById(id)

  if (!seriesData) {
    notFound()
  }

  return (
    <main className="min-h-screen page-transition">
      <Header />
      
      <section className="relative min-h-[60vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src={seriesData.backdropUrl}
            alt={seriesData.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pb-12 pt-32">
          <Link href="/">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="relative w-48 md:w-64 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={seriesData.posterUrl}
                  alt={seriesData.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary/20 p-1.5 rounded">
                  <Tv className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-primary font-medium">TV Series</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                {seriesData.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                {seriesData.description}
              </p>

              <RatingsGroup
                author={seriesData.ratings.author}
                imdb={seriesData.ratings.imdb}
                users={seriesData.ratings.users}
                size="lg"
                className="mb-6"
              />

              <TagList tags={seriesData.tags} size="md" className="mb-6" />

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{seriesData.year} - {seriesData.status === "Ongoing" ? "Present" : seriesData.seasonRatings[seriesData.seasonRatings.length - 1].year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tv className="h-4 w-4" />
                  <span>{seriesData.seasons} Season{seriesData.seasons > 1 ? "s" : ""}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>{seriesData.country}</span>
                </div>
                <span className="bg-secondary px-2 py-1 rounded">{seriesData.genre}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <SeasonRatings
                seasonRatings={seriesData.seasonRatings}
                storyType={seriesData.storyType}
                status={seriesData.status}
              />

              <SpoilerSection
                spoilerFreeReview={seriesData.spoilerFreeReview}
                spoilerReview={seriesData.spoilerReview}
              />
            </div>

            <div className="space-y-6">
              <UserRatingForm contentTitle={seriesData.title} />

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Details</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">Creator</dt>
                    <dd className="text-foreground">{seriesData.director}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Cast</dt>
                    <dd className="text-foreground">{seriesData.cast.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Story Type</dt>
                    <dd className="text-foreground">{seriesData.storyType}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd className="text-foreground">{seriesData.status}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Language</dt>
                    <dd className="text-foreground">{seriesData.language}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Country</dt>
                    <dd className="text-foreground">{seriesData.country}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
