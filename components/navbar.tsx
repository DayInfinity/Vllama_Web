"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Vllama
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/studio" className="text-gray-600 hover:text-gray-900 font-medium transition">
              Studio
            </Link>
            <Link href="/library" className="text-gray-600 hover:text-gray-900 font-medium transition">
              Gallery
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-gray-900 font-medium transition">
              Pricing
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 font-medium transition">
              About
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <button className="text-gray-600 hover:text-gray-900 font-medium transition">Log In</button>
            </Link>
            <Link href="/signup">
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-600/50 transition-all">
                Sign Up
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-600 hover:text-gray-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200 pt-4">
            <Link href="/studio" className="block px-4 py-2 text-gray-600 hover:text-gray-900">
              Studio
            </Link>
            <Link href="/library" className="block px-4 py-2 text-gray-600 hover:text-gray-900">
              Gallery
            </Link>
            <Link href="/pricing" className="block px-4 py-2 text-gray-600 hover:text-gray-900">
              Pricing
            </Link>
            <Link href="/about" className="block px-4 py-2 text-gray-600 hover:text-gray-900">
              About
            </Link>
            <div className="px-4 py-2 space-y-2">
              <Link href="/login" className="block text-gray-600 hover:text-gray-900">
                Log In
              </Link>
              <Link href="/signup">
                <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold">
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
