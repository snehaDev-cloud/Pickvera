import { Star, Film, Layers } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { SeasonRating, StoryType } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SeasonRatingsProps {
  seasonRatings: SeasonRating[]
  storyType: StoryType
  status: "Ongoing" | "Completed" | "Cancelled"
}

export function SeasonRatings({ seasonRatings, storyType, status }: SeasonRatingsProps) {
  const averageRating = (
    seasonRatings.reduce((acc, s) => acc + s.rating, 0) / seasonRatings.length
  ).toFixed(1)

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Layers className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Season Breakdown</h3>
            <p className="text-sm text-muted-foreground">
              {seasonRatings.length} Season{seasonRatings.length > 1 ? "s" : ""} &bull; {averageRating} avg
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn(
            "text-xs px-2 py-1 rounded-full font-medium",
            storyType === "Continuous" 
              ? "bg-blue-500/20 text-blue-400" 
              : "bg-purple-500/20 text-purple-400"
          )}>
            {storyType}
          </span>
          <span className={cn(
            "text-xs px-2 py-1 rounded-full font-medium",
            status === "Completed" && "bg-emerald-500/20 text-emerald-400",
            status === "Ongoing" && "bg-amber-500/20 text-amber-400",
            status === "Cancelled" && "bg-red-500/20 text-red-400"
          )}>
            {status}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {seasonRatings.map((season) => (
          <div
            key={season.season}
            className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
          >
            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-primary">{season.season}</span>
            </div>

            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-foreground">Season {season.season}</span>
                <span className="text-xs text-muted-foreground">{season.year}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Film className="h-3 w-3" />
                <span>{season.episodes} Episodes</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-background/50 px-3 py-2 rounded-md">
              <Star className="h-4 w-4 text-primary fill-current" />
              <span className="font-semibold text-foreground">{season.rating.toFixed(1)}</span>
            </div>
          </div>
        ))}
      </div>

      {storyType === "Anthology" && (
        <p className="text-xs text-muted-foreground mt-4 p-3 bg-secondary/20 rounded-lg">
          This is an anthology series. Each season tells an independent story and can be watched in any order.
        </p>
      )}
      {storyType === "Continuous" && (
        <p className="text-xs text-muted-foreground mt-4 p-3 bg-secondary/20 rounded-lg">
          This is a continuous series. Seasons should be watched in order for the best experience.
        </p>
      )}
    </Card>
  )
}
