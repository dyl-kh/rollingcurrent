import SectionHeading from "@/components/SectionHeading"
import ContactDetails from "./ContactDetails"
import ContactForm from "./ContactForm"

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          label="Get in touch"
          title="Tell Liam about your build"
          width="sm"
          description="Include your location, vehicle and what you want to power so we can plan your mobile installation."
        />
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <ContactDetails />
          <div className="md:col-span-3 bg-[#faf7f2] rounded-xl p-8 border border-[#e0d8cc]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
