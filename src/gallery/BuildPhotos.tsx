import { useRef, useState } from "react"
import type { Job } from "@/data/jobs"

export default function BuildPhotos({ job }: { job: Job }) {
  const photos = [
    { src: job.image, alt: job.vehicle },
    ...(job.extraPhotos ?? []),
  ]
  const [index, setIndex] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const move = (step: number) =>
    setIndex((i) => (i + step + photos.length) % photos.length)
  function open(i: number) {
    setIndex(i)
    viewer.current?.showModal()
  }
  return (
    <div>
      <div className="relative">
        <button
          type="button"
          className="block w-full cursor-zoom-in overflow-hidden rounded-xl bg-secondary"
          onClick={() => open(0)}
        >
          <img src={job.image} alt={job.vehicle} className="w-full" />
          <span className="absolute right-3 bottom-3 rounded-full bg-foreground/85 px-3 py-1.5 text-xs font-semibold text-white">
            View full size ↗
          </span>
        </button>
      </div>
      {photos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {photos.map(({ src, alt }, i) => (
            <button key={src} onClick={() => open(i)}>
              <img
                loading="lazy"
                className="aspect-square rounded object-cover"
                src={src}
                alt={alt}
              />
            </button>
          ))}
        </div>
      )}
      <dialog
        ref={viewer}
        aria-label="Build photos"
        className="m-auto max-w-[95vw] bg-transparent text-white backdrop:bg-black/90"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close()
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1)
          if (e.key === "ArrowRight") move(1)
        }}
      >
        <div className="flex items-center justify-between gap-5 py-3">
          <span aria-live="polite">{photos[index].alt}</span>
          <button
            className="cursor-pointer p-2"
            onClick={() => viewer.current?.close()}
          >
            Close ×
          </button>
        </div>
        <img
          className="max-h-[70dvh] w-[90vw] object-contain"
          src={photos[index].src}
          alt={photos[index].alt}
        />
        {photos.length > 1 && (
          <div className="flex justify-between py-4">
            <button onClick={() => move(-1)}>← Previous</button>
            {index + 1} / {photos.length}
            <button onClick={() => move(1)}>Next →</button>
          </div>
        )}
      </dialog>
    </div>
  )
}
