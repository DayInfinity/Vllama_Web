"use client"

import Link from "next/link"
import { ImageIcon, Video, Music, Cuboid as Cube3D } from "lucide-react"

const types = [
  {
    id: "image",
    name: "Image",
    description: "Generate AI-powered images from text prompts",
    icon: ImageIcon,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "video",
    name: "Video",
    description: "Create dynamic videos with AI",
    icon: Video,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "audio",
    name: "Audio",
    description: "Generate speech and audio from text",
    icon: Music,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: "3d",
    name: "3D Model",
    description: "Create interactive 3D models",
    icon: Cube3D,
    gradient: "from-orange-500 to-red-500",
  },
]

export function GenerationTypes() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white via-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-balance">What would you like to create?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose your generation type and select between local GPU or remote execution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {types.map((type) => {
            const Icon = type.icon
            return (
              <Link key={type.id} href={`/studio?type=${type.id}`}>
                <div className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
                  <div className="absolute inset-0 bg-white border border-gray-200 group-hover:border-gray-300 transition-all duration-300"></div>

                  {/* Colorful gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-15 bg-gradient-to-br ${type.gradient} transition-opacity duration-300`}
                  ></div>

                  <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    <div>
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${type.gradient} mb-4 shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.name}</h3>
                      <p className="text-gray-600">{type.description}</p>
                    </div>

                    <div className="flex items-center text-blue-600 group-hover:translate-x-2 transition-transform font-semibold">
                      <span className="text-sm">Start Creating</span>
                      <ArrowIcon />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ArrowIcon() {
  return (
    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  )
}
