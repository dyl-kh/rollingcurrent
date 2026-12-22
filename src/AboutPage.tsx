import { useEffect } from "react"
import about from "../content/about.json"
import { mediaUrl, withBase } from "@/paths"
import QuoteLink from "@/components/QuoteLink"

export default function AboutPage() {
  useEffect(() => {
    document.title = "About us · Rolling Current"
  }, [])

  return (
    <main className="bg-background pt-16">
      <section className="relative isolate overflow-hidden bg-foreground text-white">
        <img
          src={mediaUrl(about.image)}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-foreground via-foreground/85 to-foreground/35 md:via-foreground/70 md:to-transparent" />
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-28">
          <p className="mb-3 font-semibold text-sky-200">About us</p>
          <h1 className="font-display text-5xl font-bold md:text-6xl">
            {about.heading}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed md:text-xl">
            {about.intro}
          </p>
          <QuoteLink className="mt-7 inline-block px-5 py-3">
            Talk to Liam
          </QuoteLink>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-14 md:grid-cols-5 md:gap-12 md:py-20">
        <h2 className="font-display text-3xl font-bold leading-tight md:col-span-2 md:text-4xl">
          {about.storyHeading}
        </h2>
        <div className="space-y-5 leading-relaxed text-foreground/80 md:col-span-3">
          {about.story.split(/\n\s*\n/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p>
            {about.closing}{" "}
            <a
              href={withBase("/services")}
              className="underline underline-offset-4 font-semibold text-accent-hover"
            >
              {about.link}
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
