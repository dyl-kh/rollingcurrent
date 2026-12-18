import { contact } from "@/data/contact"
import { JOBS } from "@/data/jobs"
import { SERVICES } from "@/data/services"
import type { ReactNode } from "react"

const labelClass =
  "block text-xs font-semibold text-[#1c2b3a]/50 mb-1.5 uppercase tracking-wide"
const inputClass =
  "w-full bg-white border border-[#e0d8cc] text-[#1c2b3a] placeholder-[#1c2b3a]/30 px-4 py-3 rounded text-sm focus:outline-none focus:border-[#e04a1a] focus:ring-2 focus:ring-[#e04a1a]/10 transition-all duration-200"

type FieldProps = {
  label: string
  children: ReactNode
}

function Field({ label, children }: FieldProps) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  )
}

export default function ContactForm() {
  const params = new URLSearchParams(window.location.search)
  const service = SERVICES.find((item) => item.id === params.get("service"))
  const build = JOBS.find((item) => item.id === params.get("build"))

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = `Enquiry — ${data.get("service") || build?.title || "Mobile installation"}`
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Town: ${data.get("town")}`,
      "",
      data.get("message"),
    ].join("\r\n")
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name *">
          <input
            required
            type="text"
            placeholder="Your name"
            name="name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone">
          <input
            type="tel"
            placeholder="Your phone number"
            name="phone"
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Email *">
        <input
          required
          type="email"
          placeholder="your@email.com"
          name="email"
          className={inputClass}
        />
      </Field>
      <Field label="Town or suburb *">
        <input
          name="town"
          required
          placeholder="Where should we come to?"
          className={inputClass}
        />
      </Field>
      <Field label="Service needed">
        <select
          name="service"
          defaultValue={service?.title ?? ""}
          className={`${inputClass} cursor-pointer`}
        >
          <option value="">Select a service...</option>
          {SERVICES.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
      </Field>
      <Field label="Message *">
        <textarea
          required
          rows={4}
          placeholder="Tell us about your vehicle and what you need..."
          name="message"
          defaultValue={
            build
              ? `I’m interested in a setup like the ${build.title} build. `
              : ""
          }
          className={`${inputClass} resize-none`}
        />
      </Field>
      <p className="text-sm text-foreground/75">
        Your email app will open with your enquiry filled in. Review it and
        press send there.
      </p>
      <button
        type="submit"
        className="font-display w-full py-3 rounded bg-[#e04a1a] text-white font-semibold text-sm hover:bg-[#c43c10] active:bg-[#b0360c] transition-colors duration-200"
      >
        Open email draft
      </button>
    </form>
  )
}
