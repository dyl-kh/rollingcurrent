import { SERVICES } from "@/data/services"
import QuoteLink from "@/components/QuoteLink"

export default function ServiceCard({
  id,
  path,
  title,
  desc,
  related,
}: typeof SERVICES[number]) {
  const linked = SERVICES.find((service) => service.id === related)
  return (
    <article
      id={id}
      className="flex flex-col rounded-lg border border-border p-6 bg-background"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent mb-4"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
      <h3 className="font-display text-xl font-semibold mb-2">{title}</h3>
      <p className="text-foreground/75 leading-relaxed mb-4">
        {desc}{" "}
        {linked && (
          <a
            href={`#${linked.id}`}
            className="font-bold underline underline-offset-4"
          >
            {linked.title}
          </a>
        )}
      </p>
      <QuoteLink
        href={`?service=${id}#contact`}
        className="self-start mt-auto px-4 py-2"
      >
        Enquire<span className="sr-only"> about {title}</span>
      </QuoteLink>
    </article>
  )
}
