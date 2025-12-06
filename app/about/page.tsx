"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Users, Zap, Target } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative py-24 px-4 bg-gradient-to-br from-white via-blue-50 to-purple-50">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
              About{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Vllama</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Empowering creators worldwide with cutting-edge AI media generation technology.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-900">Our Mission</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We believe that AI-powered media creation should be accessible, affordable, and powerful. Our mission
                  is to democratize AI media generation and empower creators at every level to bring their visions to
                  life.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  From independent artists to large enterprises, Vllama provides the tools you need to create stunning
                  images, videos, audio, and 3D models with unprecedented ease.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl h-96 shadow-lg"></div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="inline-flex p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg text-white">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">User First</h3>
                <p className="text-gray-600">
                  Everything we build is designed with our users in mind. Your success is our success.
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="inline-flex p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Innovation</h3>
                <p className="text-gray-600">
                  We push the boundaries of what's possible with AI technology every single day.
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="inline-flex p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg text-white">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Excellence</h3>
                <p className="text-gray-600">We're committed to delivering the highest quality results and service.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">Ready to Create?</h2>
            <p className="text-xl text-gray-600">
              Join thousands of creators using Vllama to bring their ideas to life.
            </p>
            <Link href="/signup">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-600/50 transition-all">
                Get Started Free
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
