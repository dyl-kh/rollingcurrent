import BuildPhotos from "./BuildPhotos"
import ServiceDialog from "@/services/ServiceDialog"
import { SERVICES, type Service } from "@/data/services"
import { useEffect, useState } from "react"
import { JOBS, type Job } from "@/data/jobs"
import QuoteLink from "@/components/QuoteLink"
import { withBase } from "@/paths"

export default function JobPage({ job }: { job: Job }) {
  const [activeService, setActiveService] = useState<Service>()
  const relatedServices = SERVICES.filter((service) =>
    job.services.includes(service.id),
  )
  const index = JOBS.indexOf(job)
  const next = JOBS[(index + 1) % JOBS.length]
  const previous = JOBS[(index + JOBS.length - 1) % JOBS.length]
  useEffect(() => {
    document.title = `${job.title} · Rolling Current`
  }, [job])
  return (
    <main className="bg-background pt-28 pb-20">
      <article className="max-w-5xl mx-auto px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap gap-2 text-sm text-foreground/70"
        >
          <a className="hover:text-accent" href={withBase("/")}>
            Home
          </a>{" "}
          /
          <a className="hover:text-accent" href={withBase("/gallery")}>
            Gallery
          </a>{" "}
          /<span aria-current="page">{job.title}</span>
        </nav>
        <header className="mt-8 grid items-center gap-7 md:grid-cols-2 md:gap-12">
          <div>
            <p className="text-sm font-semibold text-accent-hover">
              {job.category} · {job.vehicle}
            </p>
            <h1 className="mt-3 font-display font-bold text-4xl lg:text-5xl leading-tight">
              {job.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed">{job.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {job.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-secondary px-3 py-2 text-sm font-semibold"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <BuildPhotos job={job} />
        </header>
        <div className="mt-10 grid gap-8 border-t border-border pt-10 md:grid-cols-2 md:gap-12">
          <section className="rounded-xl bg-white border border-border p-6 sm:p-8 md:order-last">
            <p className="text-sm font-semibold text-accent-hover">
              Build sheet
            </p>
            <h2 className="mt-1 font-display font-bold text-2xl">
              What’s included
            </h2>
            {job.equipment.map(({ group, items }) => (
              <div key={group} className="mt-5 border-t border-border pt-4">
                <h3 className="font-display font-bold">{group}</h3>
                <ul className="mt-3 space-y-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-foreground/85"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className="mt-0.5 size-5 shrink-0 text-accent-hover"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m4 10 4 4 8-9" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
          <div>
            <h2 className="font-display font-bold text-2xl">How it works</h2>
            <p className="mt-3 text-foreground/80 leading-relaxed">
              {job.details}
            </p>
            {relatedServices.length > 0 && (
              <>
                {" "}
                <h2 className="mt-8 font-display font-bold text-xl">
                  Services in this build
                </h2>
                <ul className="mt-2 divide-y divide-border">
                  {relatedServices.map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        className="flex w-full cursor-pointer justify-between gap-3 py-3 text-left text-sm font-semibold hover:text-accent-hover"
                        onClick={() => setActiveService(service)}
                      >
                        {service.title}
                        <span aria-hidden="true" className="text-accent-hover">
                          →
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <QuoteLink
                className="px-5 py-3"
                href={withBase(`/?build=${job.id}#contact`)}
              >
                Enquire about a similar build
              </QuoteLink>
              {job.reelUrl && (
                <a
                  className="underline"
                  href={job.reelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on Instagram ↗
                </a>
              )}
              {job.youtubeUrl && (
                <a
                  className="underline"
                  href={job.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube ↗
                </a>
              )}
            </div>
          </div>
        </div>
        <nav
          aria-label="More builds"
          className="mt-12 border-t border-border pt-6 grid grid-cols-2 gap-6 font-display font-semibold"
        >
          <a
            className="hover:text-accent"
            href={withBase(`/gallery/${previous.id}`)}
          >
            <span className="block text-sm text-accent mb-1">
              ← Previous build
            </span>
            <img
              className="my-3 w-full aspect-[2/1] object-cover rounded-lg"
              loading="lazy"
              src={previous.image}
              alt=""
            />
            {previous.title}
          </a>
          <a
            className="text-right hover:text-accent"
            href={withBase(`/gallery/${next.id}`)}
          >
            <span className="block text-sm text-accent mb-1">Next build →</span>
            <img
              className="my-3 w-full aspect-[2/1] object-cover rounded-lg"
              loading="lazy"
              src={next.image}
              alt=""
            />
            {next.title}
          </a>
        </nav>
      </article>
      {activeService && (
        <ServiceDialog
          service={activeService}
          showNavigation={false}
          onSelect={setActiveService}
          onClose={() => setActiveService(undefined)}
        />
      )}
    </main>
  )
}
