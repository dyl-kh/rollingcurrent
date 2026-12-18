import { useEffect, useRef } from "react"
import type { Job } from "@/data/jobs"
import QuoteLink from "@/components/QuoteLink"
import { withBase } from "@/paths"

export default function JobDialog({
  job,
  jobs,
  onClose,
  onSelect,
}: {
  job: Job
  jobs: Job[]
  onClose: () => void
  onSelect: (job: Job) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const index = jobs.findIndex((item) => item.id === job.id)
  const move = (step: number) =>
    onSelect(jobs[(index + step + jobs.length) % jobs.length])

  useEffect(() => {
    const element = dialog.current!
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = overflow
    }
  }, [])

  useEffect(() => {
    if (dialog.current) dialog.current.scrollTop = 0
  }, [job])

  return (
    <dialog
      ref={dialog}
      className="m-auto w-[94%] max-w-3xl max-h-[92dvh] rounded-xl bg-background text-foreground shadow-xl backdrop:bg-foreground/70"
      aria-labelledby="job-dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1)
        if (event.key === "ArrowRight") move(1)
      }}
    >
      <div className="sticky top-0 bg-background border-b border-border flex items-center justify-between gap-3 px-5 py-3">
        {jobs.length > 1 && (
          <div className="flex items-center gap-3 text-sm font-semibold">
            <button
              type="button"
              onClick={() => move(-1)}
              className="hover:underline py-2"
            >
              ← Previous
            </button>
            <span className="text-foreground/60">
              {index + 1} / {jobs.length}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              className="hover:underline py-2"
            >
              Next →
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="ml-auto rounded-full bg-white w-9 h-9 text-2xl"
        >
          ×
        </button>
      </div>
      <div aria-live="polite">
        <img
          src={job.image}
          alt=""
          className="w-full h-[30dvh] object-cover bg-[#e8e0d4]"
        />
        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            {job.category} · {job.vehicle}
          </p>
          <h2
            id="job-dialog-title"
            className="font-display mt-2 text-3xl font-bold"
          >
            {job.title}
          </h2>
          <p className="mt-2 text-lg">{job.summary}</p>
          <h3 className="font-display mt-5 font-semibold">What’s included</h3>
          <p className="mt-1 text-foreground/80 leading-relaxed">
            {job.details}
          </p>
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
    </dialog>
  )
}
