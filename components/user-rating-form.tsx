"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface UserRatingFormProps {
  contentTitle: string
}

export function UserRatingForm({ contentTitle }: UserRatingFormProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return (
      <Card className="bg-card border-border p-6">
        <div className="text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  "h-8 w-8",
                  star <= rating ? "text-primary fill-current" : "text-muted"
                )}
              />
            ))}
          </div>
          <p className="text-foreground font-medium mb-2">
            You rated this {rating * 2}/10
          </p>
          <p className="text-sm text-muted-foreground">
            Thank you for rating {contentTitle}
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-4 text-primary"
            onClick={() => {
              setSubmitted(false)
              setRating(0)
            }}
          >
            Change Rating
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
        Rate this title
      </h3>
      <div className="flex justify-center gap-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onMouseEnter={() => setHoveredRating(star)}
            onMouseLeave={() => setHoveredRating(0)}
            onClick={() => setRating(star)}
            className="p-1 transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                "h-8 w-8 transition-colors",
                star <= (hoveredRating || rating)
                  ? "text-primary fill-current"
                  : "text-muted-foreground"
              )}
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <p className="text-center text-sm text-muted-foreground mb-4">
          Your rating: {rating * 2}/10
        </p>
      )}
      <Button
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={rating === 0}
        onClick={handleSubmit}
      >
        Submit Rating
      </Button>
      <p className="text-xs text-muted-foreground text-center mt-3">
        Sign in to save your rating
      </p>
    </Card>
  )
}
