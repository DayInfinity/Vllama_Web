"use client"

import { Zap, Shield, Gauge, Cloud, Palette, Code } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Choose local GPU execution for instant results or use remote processing for unlimited scaling",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "All generation history is stored securely. You own your creations with end-to-end encryption.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Gauge,
    title: "Flexible Backend",
    description: "Switch between local and remote execution on the fly. Scale effortlessly with no limits.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cloud,
    title: "Cloud Integration",
    description: "Seamlessly integrate with cloud services. Store and manage your projects anywhere.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Palette,
    title: "Creative Control",
    description: "Fine-tune every parameter. Advanced controls for professionals and quick presets for beginners.",
    gradient: "from-pink-500 to-red-500",
  },
  {
    icon: Code,
    title: "API Access",
    description: "Full REST and WebSocket APIs. Build custom workflows and integrations with ease.",
    gradient: "from-indigo-500 to-purple-500",
  },
]

export function Features() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Powerful Features for Everyone</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to create stunning AI media</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className="group relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all hover:shadow-xl"
              >
                <div
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-full -mr-10 -mt-10 group-hover:opacity-20 transition-opacity`}
                ></div>

                <div
                  className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.gradient} mb-6 text-white shadow-lg`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
