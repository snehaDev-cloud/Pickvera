import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Globe, Users } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RatingsGroup } from "@/components/rating-badge"
import { TagList } from "@/components/tag-chip"
import { SpoilerSection } from "@/components/spoiler-section"
import { UserRatingForm } from "@/components/user-rating-form"
import { Button } from "@/components/ui/button"
import { getMovieById, movies } from "@/lib/data"

export function generateStaticParams() {
  return movies.map((movie) => ({
    id: movie.id,
  }))
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params
  const movie = getMovieById(id)

  if (!movie) {
    notFound()
  }

  return (
    <main className="min-h-screen page-transition">
      <Header />
      
      <section className="relative min-h-[60vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src={movie.backdropUrl}
            alt={movie.title}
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
                  src={movie.posterUrl}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex-grow">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                {movie.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                {movie.description}
              </p>

              <RatingsGroup
                author={movie.ratings.author}
                imdb={movie.ratings.imdb}
                users={movie.ratings.users}
                size="lg"
                className="mb-6"
              />

              <TagList tags={movie.tags} size="md" className="mb-6" />

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{movie.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{movie.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>{movie.country}</span>
                </div>
                <span className="bg-secondary px-2 py-1 rounded">{movie.rating}</span>
                <span className="bg-secondary px-2 py-1 rounded">{movie.genre}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <SpoilerSection
                spoilerFreeReview={movie.spoilerFreeReview}
                spoilerReview={movie.spoilerReview}
              />
            </div>

            <div className="space-y-6">
              <UserRatingForm contentTitle={movie.title} />

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Details</h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">Director</dt>
                    <dd className="text-foreground">{movie.director}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Cast</dt>
                    <dd className="text-foreground">{movie.cast.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Language</dt>
                    <dd className="text-foreground">{movie.language}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Country</dt>
                    <dd className="text-foreground">{movie.country}</dd>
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
