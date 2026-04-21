import Navbar from "@/components/landing/navbar"
import Hero from "@/components/landing/hero"
import StatsBar from "@/components/landing/stats-bar"
import About from "@/components/landing/about"
import Products from "@/components/landing/products"
import Gallery from "@/components/landing/gallery"
import FeaturedReel from "@/components/landing/featured-reel"
import ProductionProcess from "@/components/landing/production-process"
import Reviews from "@/components/landing/reviews"
import Contact from "@/components/landing/contact"
import Footer from "@/components/landing/footer"
import FloatingButton from "@/components/landing/floating-button"
import ScrollAnimator from "@/components/landing/scroll-animator"

export default function Home() {
  return (
    <main>
      <ScrollAnimator />
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Products />
      <Gallery />
      <FeaturedReel />
      <ProductionProcess />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingButton />
    </main>
  )
}
