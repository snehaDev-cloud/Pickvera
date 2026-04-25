"use client"

import { useState } from "react"
import { ChevronDown, AlertTriangle, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SpoilerSectionProps {
  spoilerFreeReview: string
  spoilerReview: string
}

export function SpoilerSection({ spoilerFreeReview, spoilerReview }: SpoilerSectionProps) {
  const [showSpoilers, setShowSpoilers] = useState(false)

  return (
    <div className="space-y-8">
      <Card className="bg-card border-border p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Eye className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Spoiler-Free Review</h2>
            <p className="text-sm text-muted-foreground">Safe to read before watching</p>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed text-lg">
          {spoilerFreeReview}
        </p>
      </Card>

      <Card className={cn(
        "border-border overflow-hidden transition-all duration-300",
        showSpoilers ? "bg-card" : "bg-secondary/50"
      )}>
        <button
          onClick={() => setShowSpoilers(!showSpoilers)}
          className="w-full p-6 flex items-center justify-between hover:bg-secondary/30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-2 rounded-lg transition-colors",
              showSpoilers ? "bg-primary/10" : "bg-amber-500/10"
            )}>
              {showSpoilers ? (
                <EyeOff className="h-5 w-5 text-primary" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-amber-400" />
              )}
            </div>
            <div className="text-left">
              <h2 className="text-xl font-bold text-foreground">Spoiler Review</h2>
              <p className="text-sm text-muted-foreground">
                {showSpoilers ? "Contains major plot details" : "Click to reveal spoilers"}
              </p>
            </div>
          </div>
          <ChevronDown className={cn(
            "h-5 w-5 text-muted-foreground transition-transform duration-300",
            showSpoilers && "rotate-180"
          )} />
        </button>

        <div className={cn(
          "overflow-hidden transition-all duration-300",
          showSpoilers ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="px-6 pb-6 md:px-8 md:pb-8">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-primary flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Warning: The following section contains major spoilers
              </p>
            </div>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {spoilerReview}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
