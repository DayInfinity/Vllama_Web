"use client"

import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Zap, Cloud } from "lucide-react"
import { NextResponse } from "next/server"

const models = {
  image: ["Flux Realism", "Stable Diffusion 3", "DALL-E Style"],
  video: ["FlexiFilm 1.0", "AnimateStudio Pro"],
  audio: ["Neural TTS Pro", "Voice Synthesis"],
  "3d": ["NeRF Studio", "3D Mesh Generator"],
}

export function ConfigPanel({ generationType, onGenerate, onGenerating }) {
  const [selectedModel, setSelectedModel] = useState(models[generationType][0])
  const [backend, setBackend] = useState("local")
  const [prompt, setPrompt] = useState("")

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    onGenerating()

    try {
      const response = await fetch(`/api/${generationType}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          model: selectedModel,
          useKaggle: backend === 'remote',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to call backend')
      }

      const data = await response.json()

      onGenerate({
        prompt,
        model: selectedModel,
        backend,
        type: generationType,
        result: data,
      })
    } catch (error) {
      onGenerate({
        prompt,
        model: selectedModel,
        backend,
        type: generationType,
        error: error instanceof Error ? error.message : 'Unknown error',
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Generation Model</label>
        <Select value={selectedModel} onValueChange={setSelectedModel}>
          <SelectTrigger className="bg-card border border-border/50 h-12">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {models[generationType].map((model) => (
              <SelectItem key={model} value={model}>
                {model}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Execution Backend</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: "local", label: "Local GPU", icon: Zap },
            { id: "remote", label: "Remote (Kaggle)", icon: Cloud },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setBackend(id)}
              className={`flex items-center justify-center gap-2 py-3 rounded-lg border transition-all ${backend === id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border/50 bg-card text-muted-foreground hover:border-primary/30"
                }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Prompt</label>
        <Textarea
          placeholder="Describe what you want to create..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="bg-card border border-border/50 min-h-32 resize-none"
        />
        <p className="text-xs text-muted-foreground">Be specific and descriptive for best results</p>
      </div>

      <Button
        onClick={handleGenerate}
        disabled={!prompt.trim()}
        className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg"
      >
        Generate {generationType.charAt(0).toUpperCase() + generationType.slice(1)}
      </Button>

      <div className="grid grid-cols-2 gap-3 pt-6 border-t border-border/50">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Model</p>
          <p className="text-sm font-semibold text-foreground truncate">{selectedModel}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Backend</p>
          <p className="text-sm font-semibold text-foreground capitalize">{backend}</p>
        </div>
      </div>
    </div>
  )
}
