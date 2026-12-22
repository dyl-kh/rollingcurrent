import { useState, useEffect } from "react"
import { appPathname, withBase } from "./paths"
import { JOBS } from "./data/jobs"
import JobPage from "./gallery/JobPage"
import ServicesPage from "./ServicesPage"
import Gallery from "./Gallery"
import Header from "./components/Header"
import Footer from "./components/Footer"
import FloatingCTA from "./components/FloatingCTA"
import Hero from "./home/Hero"
import Services from "./home/Services"
import WorkPreview from "./home/WorkPreview"
import ServiceArea from "./home/ServiceArea"
import AboutPage from "./AboutPage"
import Contact from "./home/Contact"

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const pathname = appPathname()
  const job = JOBS.find((item) => pathname === `/gallery/${item.id}`)

  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      if (window.location.hash === "#about") {
        window.location.replace(withBase("/about"))
        return
      }
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" })
    }
  }, [pathname])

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
    <div className="min-h-full bg-[#dbdbdb]">
      <Header scrolled={scrolled} pathname={pathname} />
      {pathname === "/about" ? (
        <AboutPage />
      ) : pathname === "/services" ? (
        <ServicesPage />
      ) : job ? (
        <JobPage job={job} />
      ) : pathname === "/gallery" || pathname.startsWith("/gallery/") ? (
        <Gallery />
      ) : (
        <>
          <Hero />
          <WorkPreview />
          <Services />
          <ServiceArea />
          <Contact />
        </>
      )}
      <Footer />
      <FloatingCTA visible={pastHero} />
    </div>
  )
}
