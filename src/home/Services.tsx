import SectionHeading from "@/components/SectionHeading"
import { SERVICES } from "@/data/services"
import ServiceCard from "./ServiceCard"
import VictronBanner from "./VictronBanner"

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="What we do"
          title="Our Services"
          description="From a wiring tidy-up to a complete off-grid build, we come to you. Looking for something specific? Ask Liam about your setup."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
        <VictronBanner />
      </div>
    </section>
  )
}
