import { MovieCard } from "@/components/movie-card"
import { TrendingUp, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { movies } from "@/lib/data"
import Link from "next/link"

export function TrendingSection() {
  const trendingMovies = movies.slice(0, 6)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Trending Now</h2>
              <p className="text-muted-foreground">Most reviewed thrillers this week</p>
            </div>
          </div>
          <Link href="/browse?type=movies">
            <Button variant="ghost" className="text-primary hover:text-primary/80 gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} content={movie} />
          ))}
        </div>
      </div>
    </section>
  )
}
