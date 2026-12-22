import { useEffect, useRef } from "react"
import { SERVICES, type Service } from "@/data/services"
import ServiceIcon from "./ServiceIcon"
import QuoteLink from "@/components/QuoteLink"
import { withBase } from "@/paths"

export default function ServiceDialog({
  service,
  onClose,
  onSelect,
  showNavigation = true,
}: {
  showNavigation?: boolean
  service: Service
  onClose: () => void
  onSelect: (service: Service) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const related = SERVICES.find((item) => item.id === service.related)
  const index = SERVICES.findIndex((item) => item.id === service.id)
  const move = (step: number) =>
    onSelect(SERVICES[(index + step + SERVICES.length) % SERVICES.length])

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
  }, [service])

  return (
    <dialog
      ref={dialog}
      className="m-auto w-[94%] max-w-lg max-h-[92dvh] rounded-xl bg-background text-foreground shadow-xl backdrop:bg-foreground/70"
      aria-labelledby="service-dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (!showNavigation) return
        if (event.key === "ArrowLeft") move(-1)
        if (event.key === "ArrowRight") move(1)
      }}
    >
      <div className="sticky top-0 bg-background border-b border-border flex items-center justify-between gap-3 px-5 py-3">
        {showNavigation && SERVICES.length > 1 && (
          <div className="flex items-center gap-3 text-sm font-semibold">
            <button
              type="button"
              onClick={() => move(-1)}
              className="hover:underline py-2"
            >
              ← Previous
            </button>
            <span className="text-foreground/60">
              {index + 1} / {SERVICES.length}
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
        <div className="p-6 sm:p-8">
          <ServiceIcon path={service.path} />
          <h2
            id="service-dialog-title"
            className="font-display mt-4 text-3xl font-bold"
          >
            {service.title}
          </h2>
          <p className="mt-4 leading-relaxed text-foreground/80">
            {service.desc}
          </p>
          {related && (
            <button
              className="mt-4 block text-sm underline underline-offset-4"
              onClick={() => onSelect(related)}
            >
              Related service · {related.title}
            </button>
          )}
          <QuoteLink
            href={withBase(`/?service=${service.id}#contact`)}
            className="mt-6 inline-block px-5 py-3"
          >
            Enquire about this service
          </QuoteLink>
        </div>
      </div>
    </dialog>
  )
}
