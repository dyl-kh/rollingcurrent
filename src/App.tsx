import { useState, useEffect } from "react"
import { appPathname } from "./paths"
import Gallery from "./Gallery"
import Header from "./components/Header"
import Footer from "./components/Footer"
import FloatingCTA from "./components/FloatingCTA"
import Hero from "./home/Hero"
import Services from "./home/Services"
import WorkPreview from "./home/WorkPreview"
import ServiceArea from "./home/ServiceArea"
import About from "./home/About"
import Contact from "./home/Contact"

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const pathname = appPathname()
  const isGallery = pathname === "/gallery"

  useEffect(() => {
    if (!isGallery && window.location.hash) {
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" })
    }
  }, [isGallery])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60)
      setPastHero(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="min-h-full bg-[#faf7f2]">
      <Header scrolled={scrolled} pathname={pathname} />
      {isGallery ? (
        <Gallery />
      ) : (
        <>
          <Hero />
          <WorkPreview />
          <Services />
          <ServiceArea />
          <About />
          <Contact />
        </>
      )}
      <Footer />
      <FloatingCTA visible={pastHero} />
    </div>
  )
}
