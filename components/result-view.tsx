"use client"

import { Loader2, Download, Share2 } from "lucide-react"

export function ResultView({ result, isGenerating, type }: {
  result: any;
  isGenerating: boolean;
  type: string;
}) {
  if (isGenerating) {
    return (
      <div className="flex items-center justify-center min-h-96 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50">
        <div className="text-center space-y-4">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
            <Loader2 className="w-full h-full animate-spin text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Generating {type}...</p>
            <p className="text-xs text-muted-foreground mt-1">This usually takes 30-120 seconds</p>
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-96 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">Your creation will appear here</p>
          <p className="text-xs text-muted-foreground/50">Configure and generate from the left panel</p>
        </div>
      </div>
    )
  }

  console.log("Result object:", result);

  if (result?.error) {
    return (
      <div className="flex items-center justify-center min-h-96 rounded-2xl bg-destructive/5 border border-destructive/20">
        <div className="text-center space-y-2 p-6">
          <p className="text-destructive font-semibold">Generation Failed</p>
          <p className="text-sm text-muted-foreground">{result.error}</p>
        </div>
      </div>
    )
  }

  const audioBase64 = result?.result?.audioData;
  if (type === "audio" && audioBase64) {
    result.result.audioUrl = `data:audio/wav;base64,${audioBase64}`;
    console.log("Constructed audio URL from base64 data.");
  }

  const mediaUrl = result?.result?.imageUrl || result?.result?.videoUrl || result?.result?.audioUrl || result?.result?.modelUrl || result?.result?.imageData || result?.result?.videoData
  console.log("Media URL:", mediaUrl);
  
  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-xl border border-border/50 p-2 min-h-96">
        {mediaUrl ? (
          <div className="relative w-full h-full">
            {type === "image" && (
              <img 
                src={mediaUrl.startsWith('data:') ? mediaUrl : `data:image/png;base64,${mediaUrl}`}
                alt={result.prompt}
                className="w-full h-auto rounded-lg object-contain"
              />
            )}
            {type === "video" && (
              <video 
                src={mediaUrl} 
                controls 
                className="w-full h-auto rounded-lg"
              />
            )}
            {type === "audio" && (
              <div className="flex items-center justify-center min-h-96">
                <audio src={mediaUrl} controls className="w-full max-w-md" />
              </div>
            )}
            {type === "3d" && (
              <div className="flex items-center justify-center min-h-96">
                <p className="text-muted-foreground">3D viewer coming soon...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center space-y-4">
              <div className="w-48 h-48 mx-auto rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <p className="text-muted-foreground text-sm">Processing...</p>
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{result.model}</p>
                <p className="text-xs text-muted-foreground mt-1">Backend: {result.backend}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
          <Download className="w-4 h-4" />
          <span className="text-sm font-semibold">Download</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-border/50 text-foreground hover:bg-card transition-colors">
          <Share2 className="w-4 h-4" />
          <span className="text-sm font-semibold">Share</span>
        </button>
      </div>

      <div className="p-4 rounded-lg bg-card/50 border border-border/50 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">Generation Details</p>
        <p className="text-sm text-foreground">{result.prompt}</p>
      </div>
    </div>
  )
}
