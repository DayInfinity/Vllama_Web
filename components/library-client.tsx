"use client"

import Link from "next/link"
import { ChevronLeft, Grid3X3, List } from "lucide-react"
import { useState } from "react"

const dummyGenerations = [
  { id: 1, type: "image", title: "Futuristic City", date: "2 hours ago" },
  { id: 2, type: "video", title: "Abstract Motion", date: "5 hours ago" },
  { id: 3, type: "audio", title: "Ambient Background", date: "1 day ago" },
  { id: 4, type: "3d", title: "Crystal Structure", date: "2 days ago" },
  { id: 5, type: "image", title: "Serene Landscape", date: "3 days ago" },
  { id: 6, type: "video", title: "Particle Effect", date: "4 days ago" },
]

export function LibraryClient() {
  const [view, setView] = useState("grid")

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-border/50 backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <h1 className="text-xl font-semibold text-foreground">Your Library</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg transition-colors ${
                view === "grid" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg transition-colors ${
                view === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dummyGenerations.map((item) => (
              <div key={item.id} className="group rounded-xl overflow-hidden cursor-pointer">
                <div className="relative h-64 bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50 group-hover:border-primary/50 transition-all rounded-xl flex items-center justify-center">
                  <div className="text-center space-y-2 opacity-75 group-hover:opacity-100 transition-opacity">
                    <div className="text-3xl">
                      {item.type === "image" && "🖼️"}
                      {item.type === "video" && "🎬"}
                      {item.type === "audio" && "🔊"}
                      {item.type === "3d" && "📦"}
                    </div>
                    <p className="text-sm text-foreground font-semibold">{item.type.toUpperCase()}</p>
                  </div>
                </div>
                <div className="p-4 bg-card/30 border-x border-b border-border/50">
                  <p className="font-semibold text-foreground text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {dummyGenerations.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/50 transition-colors cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">
                    {item.type === "image" && "🖼️"}
                    {item.type === "video" && "🎬"}
                    {item.type === "audio" && "🔊"}
                    {item.type === "3d" && "📦"}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.type.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
