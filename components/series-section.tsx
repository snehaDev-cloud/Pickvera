import { MovieCard } from "@/components/movie-card"
import { Tv, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { series } from "@/lib/data"
import Link from "next/link"

export function SeriesSection() {
  const featuredSeries = series.slice(0, 4)

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Tv className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Series</h2>
              <p className="text-muted-foreground">Binge-worthy thriller series</p>
            </div>
          </div>
          <Link href="/browse?type=series">
            <Button variant="ghost" className="text-primary hover:text-primary/80 gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredSeries.map((s) => (
            <MovieCard key={s.id} content={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
