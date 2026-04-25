"use client"

import { useState, useMemo } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Film, Tv, Filter, X, Search } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MovieCard } from "@/components/movie-card"
import { FilterSidebar, DECADES } from "@/components/filter-sidebar"
import { ActiveFilters } from "@/components/active-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { movies, series } from "@/lib/data"
import type { Tag, Content } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function BrowsePage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const initialType = searchParams.get("type") as "movies" | "series" | null
  const [activeTab, setActiveTab] = useState<"all" | "movies" | "series">(
    initialType === "movies" ? "movies" : initialType === "series" ? "series" : "all"
  )
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  
  const [includeTags, setIncludeTags] = useState<Tag[]>([])
  const [excludeTags, setExcludeTags] = useState<Tag[]>([])
  const [selectedYears, setSelectedYears] = useState<number[]>([])
  const [selectedDecade, setSelectedDecade] = useState<string | null>(null)

  const handleTabChange = (tab: "all" | "movies" | "series") => {
    setActiveTab(tab)
    if (tab === "all") {
      router.push("/browse")
    } else {
      router.push(`/browse?type=${tab}`)
    }
  }

  // 3-state toggle: Neutral → Include → Exclude → Neutral
  const handleToggleTagState = (tag: Tag) => {
    const isIncluded = includeTags.includes(tag)
    const isExcluded = excludeTags.includes(tag)

    if (!isIncluded && !isExcluded) {
      // Neutral → Include
      setIncludeTags((prev) => [...prev, tag])
    } else if (isIncluded) {
      // Include → Exclude
      setIncludeTags((prev) => prev.filter((t) => t !== tag))
      setExcludeTags((prev) => [...prev, tag])
    } else {
      // Exclude → Neutral
      setExcludeTags((prev) => prev.filter((t) => t !== tag))
    }
  }

  const handleRemoveTag = (tag: Tag) => {
    setIncludeTags((prev) => prev.filter((t) => t !== tag))
    setExcludeTags((prev) => prev.filter((t) => t !== tag))
  }

  const handleToggleYear = (year: number) => {
    setSelectedYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    )
    setSelectedDecade(null)
  }

  const handleRemoveYear = (year: number) => {
    setSelectedYears((prev) => prev.filter((y) => y !== year))
  }

  const handleSelectDecade = (decade: string | null) => {
    setSelectedDecade(decade)
    setSelectedYears([])
  }

  const handleRemoveDecade = () => {
    setSelectedDecade(null)
  }

  const handleReset = () => {
    setIncludeTags([])
    setExcludeTags([])
    setSelectedYears([])
    setSelectedDecade(null)
    setSearchQuery("")
  }

  const filteredContent = useMemo(() => {
    let content: Content[] = []
    
    if (activeTab === "all") {
      content = [...movies, ...series]
    } else if (activeTab === "movies") {
      content = movies
    } else {
      content = series
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      content = content.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.genre.toLowerCase().includes(query) ||
          item.director.toLowerCase().includes(query)
      )
    }

    // Include tags = AND logic (items must contain ALL selected include tags)
    if (includeTags.length > 0) {
      content = content.filter((item) =>
        includeTags.every((tag) => item.tags.includes(tag))
      )
    }

    // Exclude tags = NOT logic (items must not contain ANY excluded tags)
    if (excludeTags.length > 0) {
      content = content.filter((item) =>
        excludeTags.every((tag) => !item.tags.includes(tag))
      )
    }

    if (selectedYears.length > 0) {
      content = content.filter((item) =>
        selectedYears.includes(parseInt(item.year))
      )
    }

    if (selectedDecade) {
      const decade = DECADES.find((d) => d.label === selectedDecade)
      if (decade) {
        content = content.filter((item) => {
          const year = parseInt(item.year)
          return year >= decade.start && year <= decade.end
        })
      }
    }

    return content.sort((a, b) => b.ratings.author - a.ratings.author)
  }, [activeTab, searchQuery, includeTags, excludeTags, selectedYears, selectedDecade])

  const activeFiltersCount = includeTags.length + excludeTags.length + selectedYears.length + (selectedDecade ? 1 : 0)

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-24 pb-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Browse</h1>
            <p className="text-muted-foreground">Discover thriller movies and series</p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
              <button
                onClick={() => handleTabChange("all")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  activeTab === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                All
              </button>
              <button
                onClick={() => handleTabChange("movies")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  activeTab === "movies"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Film className="h-4 w-4" />
                Movies
              </button>
              <button
                onClick={() => handleTabChange("series")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  activeTab === "series"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Tv className="h-4 w-4" />
                Series
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-grow md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search titles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-secondary border-border"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "gap-2 md:hidden",
                  showFilters && "bg-primary text-primary-foreground border-primary"
                )}
              >
                {showFilters ? <X className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
                {activeFiltersCount > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </div>
          </div>

          <div className="flex gap-8">
            <aside className={cn(
              "w-full md:w-80 flex-shrink-0",
              "fixed md:relative inset-0 z-40 md:z-auto",
              "bg-background md:bg-transparent",
              "p-4 md:p-0",
              "overflow-y-auto",
              showFilters ? "block" : "hidden md:block"
            )}>
              <div className="md:hidden flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <FilterSidebar
                includeTags={includeTags}
                excludeTags={excludeTags}
                selectedYears={selectedYears}
                selectedDecade={selectedDecade}
                onToggleTagState={handleToggleTagState}
                onRemoveTag={handleRemoveTag}
                onToggleYear={handleToggleYear}
                onSelectDecade={handleSelectDecade}
                onReset={handleReset}
              />
            </aside>

            <div className="flex-grow">
              {/* Active Filters Chips */}
              <ActiveFilters
                includeTags={includeTags}
                excludeTags={excludeTags}
                selectedYears={selectedYears}
                selectedDecade={selectedDecade}
                onRemoveTag={handleRemoveTag}
                onRemoveYear={handleRemoveYear}
                onRemoveDecade={handleRemoveDecade}
                onClearAll={handleReset}
                resultCount={filteredContent.length}
              />

              {/* Results count when no active filters */}
              {activeFiltersCount === 0 && (
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-muted-foreground">
                    {filteredContent.length} result{filteredContent.length !== 1 ? "s" : ""}
                  </p>
                </div>
              )}

              {filteredContent.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {filteredContent.map((content) => (
                    <MovieCard key={content.id} content={content} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="bg-secondary/50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or search query
                  </p>
                  <Button variant="outline" onClick={handleReset}>
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
