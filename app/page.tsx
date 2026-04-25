import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CommunityRecommends } from "@/components/community-recommends"
import { TrendingSection } from "@/components/trending-section"
import { SeriesSection } from "@/components/series-section"
import { TopRatedSection } from "@/components/top-rated-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <TopRatedSection />
      <CommunityRecommends />
      <Footer />
    </main>
  )
}
