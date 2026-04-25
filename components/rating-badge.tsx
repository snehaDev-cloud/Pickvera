import { cn } from "@/lib/utils"

interface RatingBadgeProps {
  label: string
  rating: number
  variant?: "author" | "imdb" | "users"
  size?: "sm" | "md" | "lg"
  className?: string
}

const variantStyles = {
  author: "bg-primary/20 text-primary border-primary/30",
  imdb: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  users: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
}

const sizeStyles = {
  sm: "text-xs px-2 py-1 gap-1",
  md: "text-sm px-2.5 py-1.5 gap-1.5",
  lg: "text-base px-3 py-2 gap-2",
}

export function RatingBadge({
  label,
  rating,
  variant = "author",
  size = "sm",
  className,
}: RatingBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border font-medium",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      <span className="opacity-70">{label}</span>
      <span className="font-bold">{rating.toFixed(1)}</span>
    </div>
  )
}

interface RatingsGroupProps {
  author: number
  imdb: number
  users: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function RatingsGroup({
  author,
  imdb,
  users,
  size = "sm",
  className,
}: RatingsGroupProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <RatingBadge label="Author" rating={author} variant="author" size={size} />
      <RatingBadge label="IMDb" rating={imdb} variant="imdb" size={size} />
      <RatingBadge label="Users" rating={users} variant="users" size={size} />
    </div>
  )
}
