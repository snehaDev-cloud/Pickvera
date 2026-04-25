export type ContentType = "movie" | "series"

export type Tag =
  | "Slow Burn"
  | "Fast Paced"
  | "Open Ending"
  | "Satisfying Ending"
  | "Dark"
  | "Psychological"
  | "Violent"
  | "Non-Romantic"
  | "Family Drama"
  | "Twist Ending"
  | "Mind Bending"
  | "Suspenseful"
  | "Gore"
  | "Supernatural"

export type StoryType = "Continuous" | "Anthology"

export interface Ratings {
  author: number
  imdb: number
  users: number
}

export interface SeasonRating {
  season: number
  rating: number
  year: string
  episodes: number
}

export interface BaseContent {
  id: string
  title: string
  tagline: string
  year: string
  genre: string
  ratings: Ratings
  tags: Tag[]
  posterUrl: string
  backdropUrl: string
  description: string
  spoilerFreeReview: string
  spoilerReview: string
  director: string
  cast: string[]
  country: string
  language: string
}

export interface Movie extends BaseContent {
  type: "movie"
  duration: string
  rating: string // e.g., "R", "PG-13"
}

export interface Series extends BaseContent {
  type: "series"
  seasons: number
  storyType: StoryType
  seasonRatings: SeasonRating[]
  status: "Ongoing" | "Completed" | "Cancelled"
}

export type Content = Movie | Series
