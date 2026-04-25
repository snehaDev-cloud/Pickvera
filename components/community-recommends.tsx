"use client"

import { useState, useEffect } from "react"
import { Users, TrendingUp, Plus, ChevronUp, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

interface Recommendation {
  id: string
  title: string
  count: number
  lastUpdated: number
}

const STORAGE_KEY = "nightshade-community-recommendations"

const DEFAULT_RECOMMENDATIONS: Recommendation[] = [
  { id: "1", title: "Zodiac", count: 47, lastUpdated: Date.now() },
  { id: "2", title: "Prisoners", count: 42, lastUpdated: Date.now() },
  { id: "3", title: "Se7en", count: 38, lastUpdated: Date.now() },
  { id: "4", title: "Gone Girl", count: 35, lastUpdated: Date.now() },
  { id: "5", title: "Shutter Island", count: 31, lastUpdated: Date.now() },
  { id: "6", title: "The Prestige", count: 28, lastUpdated: Date.now() },
  { id: "7", title: "Nightcrawler", count: 24, lastUpdated: Date.now() },
  { id: "8", title: "Sicario", count: 21, lastUpdated: Date.now() },
]

export function CommunityRecommends() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const [recentlyUpdated, setRecentlyUpdated] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setRecommendations(JSON.parse(stored))
      } catch {
        setRecommendations(DEFAULT_RECOMMENDATIONS)
      }
    } else {
      setRecommendations(DEFAULT_RECOMMENDATIONS)
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded && recommendations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recommendations))
    }
  }, [recommendations, isLoaded])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return

    const normalizedInput = trimmed.toLowerCase()
    const existingIndex = recommendations.findIndex(
      (r) => r.title.toLowerCase() === normalizedInput
    )

    if (existingIndex !== -1) {
      const updated = [...recommendations]
      updated[existingIndex] = {
        ...updated[existingIndex],
        count: updated[existingIndex].count + 1,
        lastUpdated: Date.now(),
      }
      setRecommendations(updated.sort((a, b) => b.count - a.count))
      setRecentlyUpdated(updated[existingIndex].id)
    } else {
      const newRec: Recommendation = {
        id: Date.now().toString(),
        title: trimmed,
        count: 1,
        lastUpdated: Date.now(),
      }
      setRecommendations(
        [...recommendations, newRec].sort((a, b) => b.count - a.count)
      )
      setRecentlyUpdated(newRec.id)
    }

    setInputValue("")
    setTimeout(() => setRecentlyUpdated(null), 1500)
  }

  const handleUpvote = (id: string) => {
    const updated = recommendations.map((r) =>
      r.id === id ? { ...r, count: r.count + 1, lastUpdated: Date.now() } : r
    )
    setRecommendations(updated.sort((a, b) => b.count - a.count))
    setRecentlyUpdated(id)
    setTimeout(() => setRecentlyUpdated(null), 1500)
  }

  const visibleRecommendations = recommendations.slice(0, 10)

  if (!isLoaded) {
    return (
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="h-64 bg-card/50 rounded-xl animate-pulse" />
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="relative rounded-xl border border-primary/20 bg-gradient-to-b from-card to-background p-6 md:p-8 shadow-[0_0_40px_-12px] shadow-primary/20">
          {/* Subtle glow effect */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          
          {/* Header */}
          <div className="relative flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                Community Recommends
              </h2>
              <p className="text-sm text-muted-foreground">
                Discover what fellow thriller fans are watching
              </p>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="relative mb-8">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Recommend a movie or series..."
                  className="h-12 pl-4 pr-4 bg-secondary/50 border-border/50 focus:border-primary/50 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button
                type="submit"
                disabled={!inputValue.trim()}
                className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Plus className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Recommend</span>
              </Button>
            </div>
          </form>

          {/* Recommendations List */}
          <div className="space-y-2">
            {visibleRecommendations.map((rec, index) => (
              <div
                key={rec.id}
                className={`group flex items-center gap-4 p-3 rounded-lg transition-all duration-300 hover:bg-secondary/30 ${
                  recentlyUpdated === rec.id
                    ? "bg-primary/10 ring-1 ring-primary/30"
                    : ""
                }`}
              >
                {/* Rank */}
                <div className="flex-shrink-0 w-8 text-center">
                  {index < 3 ? (
                    <span className="text-lg font-bold text-primary">
                      {index + 1}
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      {index + 1}
                    </span>
                  )}
                </div>

                {/* Title */}
                <Link
                  href={`/browse?search=${encodeURIComponent(rec.title)}`}
                  className="flex-1 min-w-0"
                >
                  <span className="text-foreground font-medium hover:text-primary transition-colors truncate block">
                    {rec.title}
                  </span>
                </Link>

                {/* Count */}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="w-4 h-4" />
                  <span
                    className={`text-sm tabular-nums transition-all duration-300 ${
                      recentlyUpdated === rec.id
                        ? "text-primary font-semibold scale-110"
                        : ""
                    }`}
                  >
                    {rec.count}
                  </span>
                </div>

                {/* Upvote Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleUpvote(rec.id)}
                  className="flex-shrink-0 h-8 w-8 p-0 text-muted-foreground hover:text-primary hover:bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronUp className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* View All Link */}
          {recommendations.length > 10 && (
            <div className="mt-6 text-center">
              <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                <Search className="w-4 h-4 mr-2" />
                View all {recommendations.length} recommendations
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
