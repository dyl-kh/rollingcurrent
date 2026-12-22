import type { ReactNode } from "react"
import { withBase } from "@/paths"

type QuoteLinkProps = {
  children?: ReactNode
  className?: string
  onClick?: () => void
  href?: string
}

export default function QuoteLink({
  children = "Get in Touch",
  className = "",
  onClick,
  href = withBase("/#contact"),
}: QuoteLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`font-display rounded bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent-hover transition-colors ${className}`}
    >
      {children}
    </a>
  )
}
