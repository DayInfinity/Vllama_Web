import { Hero } from "@/components/hero"
import { GenerationTypes } from "@/components/generation-types"
import { Features } from "@/components/features"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <GenerationTypes />
        <Features />
      </main>
      <Footer />
    </>
  )
}
