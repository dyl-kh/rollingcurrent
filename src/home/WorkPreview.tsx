import { withBase } from "@/paths"
import { JOBS } from "@/data/jobs"

export default function WorkPreview() {
  const preview = JOBS.filter((job) => job.featured).slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-accent text-sm font-semibold mb-2">
              Build gallery
            </p>
            <h2 className="font-display text-4xl font-bold text-[#1c2b3a]">
              Explore example builds
            </h2>
          </div>
          <a
            href={withBase("/gallery")}
            className="font-display text-sm font-semibold text-accent hover:text-accent-hover"
          >
            View the gallery
          </a>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {preview.map((job) => (
            <a
              key={job.id}
              href={withBase(`/gallery/${job.id}`)}
              className="group block"
            >
              <div className="overflow-hidden rounded-lg border border-[#e0d8cc] bg-[#e8e0d4]">
                <img
                  src={job.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent">
                {job.category}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#1c2b3a] group-hover:text-accent transition-colors">
                {job.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
