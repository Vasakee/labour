"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Moon, Sun } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, toggleTheme, mounted } = useTheme()

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">LR</span>
              </div>
              <span className="font-bold text-xl text-foreground hidden sm:inline">Labour Recruit</span>
            </Link>
          </div>
        </nav>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">LR</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Labour Recruit</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            <Link href="#how-it-works" className="text-foreground hover:text-primary transition">
              How It Works
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button>

            <div className="hidden sm:flex gap-3">
              <Link
                href="/register/employee"
                className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition"
              >
                Join as Worker
              </Link>
              <Link
                href="/register/employer"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
              >
                Hire Workers
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg transition">
              {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <Link href="#services" className="block text-foreground hover:text-primary transition py-2">
              Services
            </Link>
            <Link href="#how-it-works" className="block text-foreground hover:text-primary transition py-2">
              How It Works
            </Link>
            <Link href="/contact" className="block text-foreground hover:text-primary transition py-2">
              Contact
            </Link>
            <div className="flex gap-3 pt-4 border-t border-border">
              <Link
                href="/register/employee"
                className="flex-1 px-4 py-2 text-center text-foreground hover:bg-muted rounded-lg transition"
              >
                Join as Worker
              </Link>
              <Link
                href="/register/employer"
                className="flex-1 px-4 py-2 text-center bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
              >
                Hire Workers
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
