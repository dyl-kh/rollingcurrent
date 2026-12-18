import type { Job } from "@/data/jobs"

export default function JobCard({
  job,
  featured,
  onOpen,
}: {
  job: Job
  featured?: boolean
  onOpen: (job: Job) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(job)}
      className={`group relative overflow-hidden rounded-lg text-left border border-[#e0d8cc] bg-[#e8e0d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e04a1a] ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <img
        src={job.image}
        alt=""
        className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
          featured ? "aspect-[16/10] md:aspect-[16/8]" : "aspect-[4/3]"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c2b3a]/85 via-[#1c2b3a]/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#f4c7b4]">
          {job.category}
        </p>
        <h3 className="font-display mt-1 text-xl font-bold text-white">
          {job.title}
        </h3>
        <p className="mt-1 text-sm text-white/75">{job.vehicle}</p>
      </div>
    </button>
  )
}
