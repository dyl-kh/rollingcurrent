import { SERVICES } from "@/data/services"
import { withBase } from "@/paths"
import ServiceIcon from "@/services/ServiceIcon"

const featured = SERVICES.filter((service) => service.featured)

export default function Services() {
  return (
    <section id="services" className="bg-background py-14">
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-7 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold">Our services</h2>
          <a
            href={withBase("/services")}
            className="inline-block mt-3 text-accent hover:text-accent-hover font-semibold"
          >
            View all services →
          </a>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-x-7">
          {featured.map((service) => (
            <a
              key={service.id}
              href={withBase(`/services#${service.id}`)}
              className="flex items-center gap-3 border-b border-border py-4 font-display text-sm font-semibold hover:text-accent"
            >
              <ServiceIcon path={service.path} />
              {service.title}
              <span aria-hidden="true" className="ml-auto text-accent">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
