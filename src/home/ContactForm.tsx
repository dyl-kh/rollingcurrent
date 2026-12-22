import { contact } from "@/data/contact"
import { JOBS } from "@/data/jobs"
import { SERVICES } from "@/data/services"
import { useState, type ReactNode } from "react"

const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()

const labelClass =
  "block text-xs font-semibold text-[#1c2b3a]/50 mb-1.5 uppercase tracking-wide"
const inputClass =
  "w-full bg-white border border-[#e0d8cc] text-[#1c2b3a] placeholder-[#1c2b3a]/30 px-4 py-3 rounded text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all duration-200"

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

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  )

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    const data = new FormData(form)
    const subject = `Enquiry — ${service?.title || build?.title || "Mobile installation"}`
    if (!accessKey) {
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        `Location: ${data.get("location")}`,
        "",
        data.get("message"),
      ].join("\r\n")
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }
    data.set("access_key", accessKey)
    data.set("subject", subject)
    data.set("from_name", "Rolling Current website")
    if (build) data.set("build", build.title)
    if (service) data.set("service", service.title)
    setStatus("sending")
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      })
      if (!response.ok || (await response.json()).success !== true) {
        setStatus("error")
        return
      }
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      method="post"
      onChange={() => {
        if (status === "sent" || status === "error") setStatus("idle")
      }}
    >
      <fieldset disabled={status === "sending"} className="space-y-4 min-w-0">
        <input type="checkbox" name="botcheck" tabIndex={-1} hidden />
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
          <Field label="Phone *">
            <input
              required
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
        <Field label="Location *">
          <input
            name="location"
            required
            placeholder="Where should we come to?"
            className={inputClass}
          />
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
        {!accessKey && (
          <p className="text-sm text-foreground/75">
            Your email app will open with your enquiry filled in. Review it and
            press send there.
          </p>
        )}
        <button
          type="submit"
          className="font-display w-full py-3 rounded bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent-hover active:bg-accent-active transition-colors duration-200"
        >
          {!accessKey
            ? "Open email draft"
            : status === "sending"
              ? "Sending…"
              : "Send enquiry"}
        </button>
      </fieldset>
      <div role="status" aria-live="polite">
        {status === "sent" && (
          <p className="mt-4 font-semibold">
            Thanks! Your enquiry has been sent to Liam.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-red-800">
            We couldn’t confirm your enquiry was sent. Please try again or email{" "}
            <a className="underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
