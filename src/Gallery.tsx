import { useEffect, useState } from "react"
import QuoteLink from "@/components/QuoteLink"
import { JOBS } from "@/data/jobs"
import JobCard from "./gallery/JobCard"
import { withBase } from "./paths"
import JobFilters from "./gallery/JobFilters"

const FILTERS = ["All", ...Array.from(new Set(JOBS.map((job) => job.category)))]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const jobs =
    filter === "All" ? JOBS : JOBS.filter((job) => job.category === filter)

  useEffect(() => {
    document.title = "Gallery · Rolling Current"
    const id = window.location.hash.slice(1)
    const job = JOBS.find((item) => item.id === id)
    if (job) window.location.replace(withBase(`/gallery/${job.id}`))
    return () => {
      document.title = "Rolling Current"
    }
  }, [])

  return (
    <main className="pt-28 pb-24 bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-accent text-sm font-semibold mb-3">Gallery</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#1c2b3a] leading-tight max-w-xl">
          Build gallery
        </h1>
        <p className="mt-4 text-[#1c2b3a]/60 text-lg max-w-xl leading-relaxed">
          Choose an example build to see what’s included and ask Liam about a
          similar setup.
        </p>

        <JobFilters options={FILTERS} filter={filter} onChange={setFilter} />

        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {jobs.map((job, index) => (
            <JobCard
              key={job.id}
              job={job}
              featured={filter === "All" && index === 0}
            />
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-[#e0d8cc] bg-white px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1c2b3a]">
              Planning a similar build?
            </h2>
            <p className="mt-1 text-sm text-[#1c2b3a]/55">
              Tell us about your rig and how you travel. We’ll put together an
              estimate for a setup that suits your trips.
            </p>
          </div>
          <QuoteLink className="shrink-0 px-5 py-2.5 text-center">
            Get an Estimate
          </QuoteLink>
        </div>
      </div>
    </main>
  )
}
