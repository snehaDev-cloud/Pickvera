"use client"

import { X, Plus, Minus, RotateCcw, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { Tag } from "@/lib/types"

const ALL_TAGS: Tag[] = [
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
]

const DECADES = [
  { label: "2020s", start: 2020, end: 2029 },
  { label: "2010s", start: 2010, end: 2019 },
  { label: "2000s", start: 2000, end: 2009 },
  { label: "1990s", start: 1990, end: 1999 },
  { label: "1980s", start: 1980, end: 1989 },
]

const YEARS = Array.from({ length: 10 }, (_, i) => 2024 - i)

type TagState = "neutral" | "include" | "exclude"

interface FilterSidebarProps {
  includeTags: Tag[]
  excludeTags: Tag[]
  selectedYears: number[]
  selectedDecade: string | null
  onToggleTagState: (tag: Tag) => void
  onRemoveTag: (tag: Tag) => void
  onToggleYear: (year: number) => void
  onSelectDecade: (decade: string | null) => void
  onReset: () => void
}

function getTagState(tag: Tag, includeTags: Tag[], excludeTags: Tag[]): TagState {
  if (includeTags.includes(tag)) return "include"
  if (excludeTags.includes(tag)) return "exclude"
  return "neutral"
}

export function FilterSidebar({
  includeTags,
  excludeTags,
  selectedYears,
  selectedDecade,
  onToggleTagState,
  onRemoveTag,
  onToggleYear,
  onSelectDecade,
  onReset,
}: FilterSidebarProps) {
  const hasFilters = includeTags.length > 0 || excludeTags.length > 0 || selectedYears.length > 0 || selectedDecade !== null

  return (
    <Card className="bg-card border-border p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Filters</h3>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-muted-foreground hover:text-foreground gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Year Filters */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Year</h4>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-2">By Decade</p>
              <div className="flex flex-wrap gap-2">
                {DECADES.map((decade) => (
                  <button
                    key={decade.label}
                    onClick={() => onSelectDecade(selectedDecade === decade.label ? null : decade.label)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full border transition-colors",
                      selectedDecade === decade.label
                        ? "bg-primary/20 text-primary border-primary/40"
                        : "bg-secondary text-muted-foreground border-border hover:bg-secondary/80"
                    )}
                  >
                    {decade.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Specific Year</p>
              <div className="flex flex-wrap gap-2">
                {YEARS.map((year) => (
                  <button
                    key={year}
                    onClick={() => onToggleYear(year)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full border transition-colors",
                      selectedYears.includes(year)
                        ? "bg-primary/20 text-primary border-primary/40"
                        : "bg-secondary text-muted-foreground border-border hover:bg-secondary/80"
                    )}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tag Filters with 3-State Toggle */}
        <div className="border-t border-border pt-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-foreground">Tags</h4>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Include
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Exclude
              </span>
            </div>
          </div>
          
          <p className="text-xs text-muted-foreground mb-4">
            Click to cycle: Neutral → Include → Exclude
          </p>

          <div className="space-y-1.5">
            {ALL_TAGS.map((tag) => {
              const state = getTagState(tag, includeTags, excludeTags)
              
              return (
                <button
                  key={tag}
                  onClick={() => onToggleTagState(tag)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
                    state === "neutral" && "bg-secondary/50 hover:bg-secondary text-muted-foreground",
                    state === "include" && "bg-emerald-500/15 border border-emerald-500/40 text-emerald-400",
                    state === "exclude" && "bg-red-500/15 border border-red-500/40 text-red-400"
                  )}
                >
                  <span className={cn(
                    "text-sm",
                    state === "exclude" && "line-through"
                  )}>
                    {tag}
                  </span>
                  <div className="flex items-center gap-2">
                    {state === "include" && (
                      <div className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onRemoveTag(tag)
                          }}
                          className="p-0.5 hover:bg-emerald-500/20 rounded"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                    {state === "exclude" && (
                      <div className="flex items-center gap-1">
                        <Minus className="h-3.5 w-3.5 text-red-400" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            onRemoveTag(tag)
                          }}
                          className="p-0.5 hover:bg-red-500/20 rounded"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                    {state === "neutral" && (
                      <div className="w-4 h-4 rounded-full border border-border opacity-40" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </Card>
  )
}

export { ALL_TAGS, DECADES }
