"use client"

import { X, Plus, Minus, Calendar, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Tag } from "@/lib/types"

interface ActiveFiltersProps {
  includeTags: Tag[]
  excludeTags: Tag[]
  selectedYears: number[]
  selectedDecade: string | null
  onRemoveTag: (tag: Tag) => void
  onRemoveYear: (year: number) => void
  onRemoveDecade: () => void
  onClearAll: () => void
  resultCount: number
}

export function ActiveFilters({
  includeTags,
  excludeTags,
  selectedYears,
  selectedDecade,
  onRemoveTag,
  onRemoveYear,
  onRemoveDecade,
  onClearAll,
  resultCount,
}: ActiveFiltersProps) {
  const hasFilters = includeTags.length > 0 || excludeTags.length > 0 || selectedYears.length > 0 || selectedDecade !== null

  if (!hasFilters) {
    return null
  }

  return (
    <div className="bg-secondary/30 border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-foreground mr-2">Active Filters:</span>
        
        {/* Include Tags */}
        {includeTags.map((tag) => (
          <button
            key={`include-${tag}`}
            onClick={() => onRemoveTag(tag)}
            className="group flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-medium transition-all hover:bg-emerald-500/25"
          >
            <Plus className="h-3 w-3" />
            {tag}
            <X className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        ))}
        
        {/* Exclude Tags */}
        {excludeTags.map((tag) => (
          <button
            key={`exclude-${tag}`}
            onClick={() => onRemoveTag(tag)}
            className="group flex items-center gap-1.5 bg-red-500/15 border border-red-500/40 text-red-400 px-2.5 py-1 rounded-full text-xs font-medium transition-all hover:bg-red-500/25"
          >
            <Minus className="h-3 w-3" />
            <span className="line-through">{tag}</span>
            <X className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        ))}
        
        {/* Decade */}
        {selectedDecade && (
          <button
            onClick={onRemoveDecade}
            className="group flex items-center gap-1.5 bg-primary/15 border border-primary/40 text-primary px-2.5 py-1 rounded-full text-xs font-medium transition-all hover:bg-primary/25"
          >
            <Calendar className="h-3 w-3" />
            {selectedDecade}
            <X className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        )}
        
        {/* Years */}
        {selectedYears.map((year) => (
          <button
            key={year}
            onClick={() => onRemoveYear(year)}
            className="group flex items-center gap-1.5 bg-primary/15 border border-primary/40 text-primary px-2.5 py-1 rounded-full text-xs font-medium transition-all hover:bg-primary/25"
          >
            <Calendar className="h-3 w-3" />
            {year}
            <X className="h-3 w-3 opacity-60 group-hover:opacity-100" />
          </button>
        ))}
        
        {/* Clear All Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="ml-auto text-muted-foreground hover:text-foreground gap-1 h-7"
        >
          <RotateCcw className="h-3 w-3" />
          Clear All
        </Button>
      </div>
      
      {/* Result Count */}
      <div className="mt-3 pt-3 border-t border-border/50">
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground font-semibold">{resultCount}</span> result{resultCount !== 1 ? "s" : ""} matching your filters
        </p>
      </div>
    </div>
  )
}
