import { Award, ChevronRight, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { allContent } from "@/lib/data"

export function TopRatedSection() {
  const topRated = [...allContent]
    .sort((a, b) => b.ratings.author - a.ratings.author)
    .slice(0, 5)

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Top Rated</h2>
              <p className="text-muted-foreground">Highest author-rated thrillers</p>
            </div>
          </div>
          <Link href="/browse">
            <Button variant="ghost" className="text-primary hover:text-primary/80 gap-1">
              View All <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {topRated.map((content, index) => {
            const href = content.type === "movie" ? `/movies/${content.id}` : `/series/${content.id}`
            return (
              <Link key={content.id} href={href}>
                <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center gap-4 p-4">
                    {/* Rank */}
                    <div className="flex-shrink-0 w-10 text-center">
                      <span className={`text-2xl font-bold ${index < 3 ? "text-primary" : "text-muted-foreground"}`}>
                        #{index + 1}
                      </span>
                    </div>

                    {/* Poster */}
                    <div className="relative w-14 h-20 flex-shrink-0 overflow-hidden rounded">
                      <Image
                        src={content.posterUrl}
                        alt={content.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                          {content.title}
                        </h3>
                        <span className="text-xs bg-secondary text-muted-foreground px-2 py-0.5 rounded capitalize flex-shrink-0">
                          {content.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {content.tagline}
                      </p>
                    </div>

                    {/* Author Rating */}
                    <div className="flex-shrink-0 hidden sm:block">
                      <div className="bg-primary text-primary-foreground text-sm font-bold px-3 py-1.5 rounded">
                        {content.ratings.author.toFixed(1)}
                      </div>
                    </div>

                    {/* Read Review hint */}
                    <div className="flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0">
                      <span className="hidden md:inline">Read Review</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
