import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Play, Star, ArrowRight } from "lucide-react"
import { movies } from "@/lib/data"

export function HeroSection() {
  const featuredMovie = movies[0]

  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Cinematic thriller scene"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
              Featured Review
            </span>
            <div className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
              <Star className="h-3.5 w-3.5 fill-current" />
              {featuredMovie.ratings.author.toFixed(1)}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 leading-tight text-balance">
            {featuredMovie.title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-primary">{featuredMovie.title.split(" ").slice(-1)}</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-4 italic">
            &ldquo;{featuredMovie.tagline}&rdquo;
          </p>

          <p className="text-lg text-muted-foreground/80 mb-8 leading-relaxed max-w-xl">
            {featuredMovie.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8 text-sm text-muted-foreground">
            <span className="bg-secondary px-3 py-1 rounded">{featuredMovie.year}</span>
            <span className="bg-secondary px-3 py-1 rounded">{featuredMovie.duration}</span>
            <span className="bg-secondary px-3 py-1 rounded">{featuredMovie.genre}</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary gap-2">
              <Play className="h-5 w-5" />
              Watch Trailer
            </Button>
            <Link href={`/movies/${featuredMovie.id}`}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                Read Full Review
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
