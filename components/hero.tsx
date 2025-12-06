"use client"

import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-orange-200 via-yellow-200 to-cyan-200 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-40 -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-xl border border-gray-200 rounded-full">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI-Powered Media Generation
          </span>
        </div>

        <div className="space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 tracking-tight text-balance">
            Create Amazing{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI Media
            </span>{" "}
            Instantly
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed text-balance">
            Generate stunning images, videos, audio, and 3D models with the power of AI. Choose between local GPU
            execution for instant results or remote processing for unlimited scale.
          </p>
        </div>

        <div className="flex gap-4 justify-center flex-wrap pt-4">
          <Link href="/studio">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-600/50 transition-all duration-300 flex items-center gap-2">
              Start Creating
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="/library">
            <button className="px-8 py-4 bg-white border-2 border-gray-200 rounded-full font-semibold text-gray-900 hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
              View Gallery
            </button>
          </Link>
        </div>

        <div className="pt-16 space-y-4">
          <p className="text-sm text-gray-600">Trusted by creators and businesses worldwide</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            <div className="text-sm font-semibold text-gray-600">CreativeAI</div>
            <div className="w-px h-6 bg-gray-200"></div>
            <div className="text-sm font-semibold text-gray-600">MediaStudio</div>
            <div className="w-px h-6 bg-gray-200"></div>
            <div className="text-sm font-semibold text-gray-600">DesignHub</div>
            <div className="w-px h-6 bg-gray-200"></div>
            <div className="text-sm font-semibold text-gray-600">TechLabs</div>
          </div>
        </div>
      </div>
    </section>
  )
}
