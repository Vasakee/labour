"use client"

import { Bell, Settings, LogOut } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { Sun, Moon } from "lucide-react"

export function AdminHeader() {
  const { theme, toggleTheme, mounted } = useTheme()

  if (!mounted) {
    return (
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="px-6 sm:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Labour Recruitment Platform</p>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="bg-card border-b border-border sticky top-0 z-40">
      <div className="px-6 sm:px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-sm text-muted-foreground">Labour Recruitment Platform</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-lg transition relative">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          <button onClick={toggleTheme} className="p-2 hover:bg-muted rounded-lg transition">
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-foreground" />
            ) : (
              <Moon className="w-5 h-5 text-foreground" />
            )}
          </button>

          <button className="p-2 hover:bg-muted rounded-lg transition">
            <Settings className="w-5 h-5 text-foreground" />
          </button>

          <button className="p-2 hover:bg-muted rounded-lg transition">
            <LogOut className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}
