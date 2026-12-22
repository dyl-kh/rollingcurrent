import { useState, useEffect } from "react"
import { SERVICES, type Service } from "@/data/services"
import ServiceDialog from "./services/ServiceDialog"
import ServiceIcon from "./services/ServiceIcon"
import VictronBanner from "./services/VictronBanner"

function selectedService() {
  return SERVICES.find(
    (service) => service.id === window.location.hash.slice(1),
  )
}

export default function ServicesPage() {
  const [active, setActive] = useState(selectedService)
  useEffect(() => {
    document.title = "Services · Rolling Current"
    const sync = () => setActive(selectedService())
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])
  function select(service?: Service) {
    const url = new URL(window.location.href)
    url.hash = service?.id ?? ""
    window.history.replaceState(null, "", url)
    setActive(service)
  }
  return (
    <main className="bg-background pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-accent text-sm font-semibold mb-3">
          Mobile auto electrical
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold">
          Our services
        </h1>
        <p className="mt-4 text-foreground/70 text-lg max-w-xl leading-relaxed">
          From a wiring tidy-up to a complete off-grid build, we come to you.
          Choose a service to see what’s involved.
        </p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col items-start rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-md focus-within:shadow-md"
            >
              <ServiceIcon path={service.path} />
              <h2 className="mt-4 font-display text-xl font-bold leading-snug">
                {service.title}
              </h2>
              <p className="mt-2 mb-5 leading-relaxed text-foreground/75">
                {service.summary}
              </p>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => select(service)}
                className="mt-auto flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent-hover after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
              >
                View details
                <span className="sr-only"> for {service.title}</span>
                <span
                  aria-hidden="true"
                  className="motion-safe:transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </article>
          ))}
        </div>
        <VictronBanner />
      </div>
      {active && (
        <ServiceDialog
          service={active}
          onSelect={select}
          onClose={() => select()}
        />
      )}
    </main>
  )
}
