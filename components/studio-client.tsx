"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { ConfigPanel } from "@/components/config-panel"
import { ResultView } from "@/components/result-view"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

function StudioContent() {
  const searchParams = useSearchParams()
  const generationType = searchParams.get("type") || "image"

  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState(null)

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
          <h1 className="text-xl font-semibold text-foreground">
            Create {generationType.charAt(0).toUpperCase() + generationType.slice(1)}
          </h1>
          <div className="w-12"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ConfigPanel
            generationType={generationType}
            onGenerate={(result) => {
              setResult(result)
              setIsGenerating(false)
            }}
            onGenerating={() => setIsGenerating(true)}
          />

          <ResultView result={result} isGenerating={isGenerating} type={generationType} />
        </div>
      </div>
    </main>
  )
}

export function StudioClient() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading studio...</div>
      </main>
    }>
      <StudioContent />
    </Suspense>
  )
}
