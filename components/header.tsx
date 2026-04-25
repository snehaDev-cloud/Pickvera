"use client"

import Link from "next/link"
import { Search, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">N</span>
          </div>
          <span className="text-xl font-bold text-foreground">
            Night<span className="text-primary">Shade</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/browse?type=movies" className="text-muted-foreground hover:text-primary transition-colors">
            Movies
          </Link>
          <Link href="/browse?type=series" className="text-muted-foreground hover:text-primary transition-colors">
            Series
          </Link>
          <Link href="/browse" className="text-muted-foreground hover:text-primary transition-colors">
            Browse All
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <Button className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
            Sign In
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors py-2">
              Home
            </Link>
            <Link href="/browse?type=movies" className="text-muted-foreground hover:text-primary transition-colors py-2">
              Movies
            </Link>
            <Link href="/browse?type=series" className="text-muted-foreground hover:text-primary transition-colors py-2">
              Series
            </Link>
            <Link href="/browse" className="text-muted-foreground hover:text-primary transition-colors py-2">
              Browse All
            </Link>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Sign In
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
