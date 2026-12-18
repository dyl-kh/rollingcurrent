import { useEffect, useState } from "react"
import QuoteLink from "@/components/QuoteLink"
import { JOBS, type Job } from "@/data/jobs"
import JobCard from "./gallery/JobCard"
import JobDialog from "./gallery/JobDialog"
import JobFilters from "./gallery/JobFilters"

const FILTERS = ["All", ...Array.from(new Set(JOBS.map((job) => job.category)))]

export default function Gallery() {
  const [filter, setFilter] = useState("All")
  const [active, setActive] = useState<Job | null>(null)
  const jobs =
    filter === "All" ? JOBS : JOBS.filter((job) => job.category === filter)

  function selectJob(job: Job | null) {
    setActive(job)
    const url = new URL(window.location.href)
    url.hash = job?.id ?? ""
    window.history.replaceState(null, "", url)
  }

  useEffect(() => {
    document.title = "Gallery · Rolling Current"
    const id = window.location.hash.slice(1)
    const job = JOBS.find((item) => item.id === id)
    if (job) setActive(job)
    return () => {
      document.title = "Rolling Current"
    }
  }, [])

  return (
    <main className="pt-28 pb-24 bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-[#e04a1a] text-sm font-semibold mb-3">Gallery</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#1c2b3a] leading-tight max-w-xl">
          Build gallery
        </h1>
        <p className="mt-4 text-[#1c2b3a]/60 text-lg max-w-xl leading-relaxed">
          Choose an example build to see what’s included and ask Liam about a
          similar setup. Images are illustrative.
        </p>

        <JobFilters options={FILTERS} filter={filter} onChange={setFilter} />

        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {jobs.map((job, index) => (
            <JobCard
              key={job.id}
              job={job}
              featured={filter === "All" && index === 0}
              onOpen={selectJob}
            />
          ))}
        </div>

        <div className="mt-14 rounded-lg border border-[#e0d8cc] bg-white px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1c2b3a]">
              Planning a similar build?
            </h2>
            <p className="mt-1 text-sm text-[#1c2b3a]/55">
              Tell us about the rig and how you travel. We will quote the system
              that actually fits.
            </p>
          </div>
          <QuoteLink className="shrink-0 px-5 py-2.5 text-center" />
        </div>
      </div>

      {active && (
        <JobDialog
          job={active}
          jobs={jobs}
          onClose={() => selectJob(null)}
          onSelect={selectJob}
        />
      )}
    </main>
  )
}
