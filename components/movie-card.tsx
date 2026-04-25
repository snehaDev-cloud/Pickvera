"use client"

import Image from "next/image"
import Link from "next/link"
import { Film, Tv, ArrowRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Content } from "@/lib/types"

interface MovieCardProps {
  content: Content
}

export function MovieCard({ content }: MovieCardProps) {
  const { id, title, tagline, ratings, posterUrl, type } = content

  const href = type === "movie" ? `/movies/${id}` : `/series/${id}`
  const TypeIcon = type === "movie" ? Film : Tv

  return (
    <Link href={href}>
      <Card className="group bg-card border-border overflow-hidden hover:border-primary/50 transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={posterUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Type badge */}
          <div className="absolute top-2 left-2">
            <div className="bg-background/90 backdrop-blur-sm rounded-md p-1.5">
              <TypeIcon className="h-3.5 w-3.5 text-primary" />
            </div>
          </div>

          {/* Author rating badge */}
          <div className="absolute top-2 right-2">
            <div className="bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
              {ratings.author.toFixed(1)}
            </div>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-grow gap-2">
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-1 flex-grow">
            {tagline}
          </p>

          <div className="flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-auto pt-2">
            <span>Read Review</span>
            <ArrowRight className="h-3 w-3" />
          </div>
        </div>
      </Card>
    </Link>
  )
}
