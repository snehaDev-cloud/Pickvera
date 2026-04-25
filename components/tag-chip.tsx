import { cn } from "@/lib/utils"
import type { Tag } from "@/lib/types"

interface TagChipProps {
  tag: Tag
  size?: "sm" | "md"
  className?: string
  onClick?: () => void
  selected?: boolean
  excluded?: boolean
}

export function TagChip({
  tag,
  size = "sm",
  className,
  onClick,
  selected,
  excluded,
}: TagChipProps) {
  return (
    <span
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full font-medium transition-colors",
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1",
        onClick && "cursor-pointer hover:bg-primary/20 hover:text-primary hover:border-primary/40",
        selected && "bg-primary/20 text-primary border-primary/40",
        excluded && "bg-destructive/20 text-destructive border-destructive/40 line-through",
        !selected && !excluded && "bg-secondary text-muted-foreground border border-border",
        className
      )}
    >
      {tag}
    </span>
  )
}

interface TagListProps {
  tags: Tag[]
  size?: "sm" | "md"
  limit?: number
  className?: string
}

export function TagList({ tags, size = "sm", limit, className }: TagListProps) {
  const displayTags = limit ? tags.slice(0, limit) : tags
  const remaining = limit ? tags.length - limit : 0

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {displayTags.map((tag) => (
        <TagChip key={tag} tag={tag} size={size} />
      ))}
      {remaining > 0 && (
        <span className="text-xs text-muted-foreground px-2 py-0.5">
          +{remaining} more
        </span>
      )}
    </div>
  )
}
